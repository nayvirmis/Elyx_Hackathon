#!/usr/bin/env python3
"""
Timeline Gap Analysis Script
Identifies periods of silence > 3 days in the journey dataset
"""

import json
from datetime import datetime, timedelta

def analyze_timeline_gaps():
    """Analyze message timestamps to find gaps"""
    
    with open('public/journey_log.json', 'r') as f:
        messages = json.load(f)
    
    print('🔍 ANALYZING TIMELINE GAPS')
    print(f'Total messages: {len(messages)}')
    
    # Convert timestamps and sort
    timestamps = []
    for msg in messages:
        dt = datetime.fromisoformat(msg['timestamp'].replace('Z', '+00:00'))
        timestamps.append({
            'datetime': dt,
            'messageId': msg['messageId'],
            'sender': msg['sender'],
            'message': msg['message'][:60] + "..." if len(msg['message']) > 60 else msg['message'],
            'eventType': msg['eventType'],
            'original_msg': msg
        })
    
    # Sort by timestamp
    timestamps.sort(key=lambda x: x['datetime'])
    
    print(f"Date range: {timestamps[0]['datetime'].strftime('%Y-%m-%d')} to {timestamps[-1]['datetime'].strftime('%Y-%m-%d')}")
    
    # Find gaps > 3 days
    gaps = []
    for i in range(len(timestamps) - 1):
        current = timestamps[i]
        next_msg = timestamps[i+1]
        gap_duration = next_msg['datetime'] - current['datetime']
        
        if gap_duration.days >= 3:
            gaps.append({
                'start_datetime': current['datetime'],
                'end_datetime': next_msg['datetime'],
                'duration_days': gap_duration.days,
                'gap_hours': gap_duration.total_seconds() / 3600,
                'before_msg': current,
                'after_msg': next_msg,
                'index': i
            })
    
    print(f'\n📊 Found {len(gaps)} gaps of 3+ days:')
    for i, gap in enumerate(gaps):
        print(f"\n{i+1}. GAP: {gap['duration_days']} days ({gap['gap_hours']:.1f} hours)")
        print(f"   Period: {gap['start_datetime'].strftime('%Y-%m-%d %H:%M')} to {gap['end_datetime'].strftime('%Y-%m-%d %H:%M')}")
        print(f"   Before: [{gap['before_msg']['sender']}] {gap['before_msg']['message']}")
        print(f"   After:  [{gap['after_msg']['sender']}] {gap['after_msg']['message']}")
    
    return gaps, timestamps

def generate_gap_filler_messages(gaps, timestamps):
    """Generate meaningful messages to fill timeline gaps"""
    
    proactive_messages = []
    
    # Message templates for different team members
    ruby_proactive = [
        "Hi Rohan, just checking in to see how you're feeling with the new protocols.",
        "Good morning! How are the morning routine adjustments working for you?",
        "Checking in on your travel prep. Any concerns about maintaining protocols on the road?",
        "Hi Rohan, noticed great consistency in your metrics. How are you feeling overall?",
        "Just wanted to touch base. The team is really impressed with your progress.",
        "Morning check-in: How did the family integration discussion go with your wife?",
        "Hi there! Any questions about the upcoming protocol adjustments?",
        "Checking in after your busy week. How are energy levels holding up?"
    ]
    
    advik_insights = [
        "Rohan, I noticed your HRV peaked after your morning walks this week. Great signal that your body is responding well to them.",
        "Interesting pattern in your recovery data: your strain tolerance is improving faster than expected. Excellent adaptation.",
        "Your sleep efficiency has increased 12% over the past two weeks. The evening routine changes are clearly working.",
        "I'm seeing excellent correlation between your meditation sessions and next-day HRV. The mind-body connection is strong.",
        "Your training adaptations are ahead of schedule. Your body is responding exceptionally well to the progressive loading.",
        "Fascinating data point: your HRV variability decreased significantly, indicating better autonomic balance.",
        "Your recovery metrics show you're handling stress much better now. The protocols are building real resilience.",
        "I noticed your Zone 2 heart rate is becoming more stable. Aerobic base is strengthening beautifully."
    ]
    
    warren_insights = [
        "Rohan, your blood pressure trends show continued improvement. The morning readings are particularly encouraging.",
        "I've been reviewing your biomarker trajectory. The ApoB decline is steady and sustainable - exactly what we want to see.",
        "Your inflammatory markers continue trending downward. The integrated approach is delivering systemic benefits.",
        "Latest data suggests your cardiovascular risk has decreased by approximately 15% since we started. Excellent progress.",
        "I noticed your resting heart rate has dropped 8 BPM over the past month. Strong indicator of cardiovascular fitness gains.",
        "Your glucose response patterns from the CGM are showing improved metabolic flexibility. Very encouraging.",
        "The lipid particle size distribution in your latest results shows meaningful improvement. Real cardiovascular protection.",
        "Your endothelial function markers suggest significant improvement in vascular health. The protocols are working."
    ]
    
    rohan_questions = [
        "I've been reading about polyphenol-rich foods and longevity. Should we be incorporating more of these into my nutrition plan?",
        "I noticed my energy is highest in the mornings now. Is this related to the circadian rhythm work we've been doing?",
        "My wife asked an interesting question: could these protocols help with her hormonal health too?",
        "I read an article about cold therapy and brown fat activation. Worth exploring for my metabolism?",
        "Question about travel: I have a 14-hour flight coming up. Any advanced jet lag protocols we should consider?",
        "I've been tracking my mood alongside the health metrics. There's definitely a correlation. Is this typical?",
        "Curious about longevity: what do my current biomarkers suggest about my biological age?",
        "I read about the benefits of time-restricted eating windows. How does this fit with my current nutrition timing?"
    ]
    
    # Generate messages for each gap
    for gap_idx, gap in enumerate(gaps):
        if gap['duration_days'] <= 5:
            # Short gaps: 1 message
            num_messages = 1
        elif gap['duration_days'] <= 10:
            # Medium gaps: 2 messages  
            num_messages = 2
        else:
            # Long gaps: 3 messages
            num_messages = 3
        
        gap_duration = gap['end_datetime'] - gap['start_datetime']
        
        for msg_idx in range(num_messages):
            # Calculate timestamp within the gap
            if num_messages == 1:
                offset_ratio = 0.5  # Middle of gap
            else:
                offset_ratio = (msg_idx + 1) / (num_messages + 1)
            
            message_time = gap['start_datetime'] + (gap_duration * offset_ratio)
            
            # Choose message type and content based on context
            if msg_idx % 3 == 0:
                # Proactive check-in from Ruby
                sender = "Ruby (Elyx Concierge)"
                role = "Concierge"
                content = ruby_proactive[gap_idx % len(ruby_proactive)]
                event_type = "Proactive Check-in"
            elif msg_idx % 3 == 1:
                # Data insight from team member
                if gap_idx % 2 == 0:
                    sender = "Advik (Elyx Performance)"
                    role = "Performance Scientist"
                    content = advik_insights[gap_idx % len(advik_insights)]
                else:
                    sender = "Dr. Warren (Elyx Medical)"
                    role = "Medical Strategist"
                    content = warren_insights[gap_idx % len(warren_insights)]
                event_type = "Data Insight"
            else:
                # Curious question from Rohan
                sender = "Rohan Patel"
                role = "Member"
                content = rohan_questions[gap_idx % len(rohan_questions)]
                event_type = "Member Query"
            
            new_message = {
                "messageId": f"gap_fill_{gap_idx}_{msg_idx}",
                "timestamp": message_time.isoformat().replace('+00:00', 'Z'),
                "sender": sender,
                "senderRole": role,
                "message": content,
                "eventType": event_type,
                "decisionId": None,
                "gap_filler": True  # Mark as gap filler for tracking
            }
            
            proactive_messages.append({
                'message': new_message,
                'gap_index': gap_idx,
                'insert_after_index': gap['index']
            })
    
    return proactive_messages

def integrate_gap_fillers(messages, gap_fillers):
    """Integrate gap filler messages into the main dataset"""
    
    print(f"\n🔧 INTEGRATING {len(gap_fillers)} GAP FILLER MESSAGES")
    
    # Add gap fillers to messages
    enhanced_messages = messages.copy()
    
    for filler in gap_fillers:
        enhanced_messages.append(filler['message'])
    
    # Sort by timestamp
    enhanced_messages.sort(key=lambda x: x['timestamp'])
    
    # Renumber messageIds
    for i, msg in enumerate(enhanced_messages):
        if not msg.get('gap_filler'):
            msg['messageId'] = f"msg_{i+1:04d}"
        else:
            # Keep gap filler IDs for now, will renumber later
            pass
    
    # Final renumbering
    for i, msg in enumerate(enhanced_messages):
        msg['messageId'] = f"msg_{i+1:04d}"
        # Remove gap_filler marker
        if 'gap_filler' in msg:
            del msg['gap_filler']
    
    return enhanced_messages

def main():
    """Main gap analysis and filling function"""
    print("🕐 TIMELINE GAP ANALYSIS & FILLING")
    print("="*50)
    
    # Analyze gaps
    gaps, timestamps = analyze_timeline_gaps()
    
    if not gaps:
        print("\n✅ No significant gaps found! Timeline is well-paced.")
        return
    
    # Generate gap fillers
    print(f"\n🔧 GENERATING GAP FILLER MESSAGES")
    gap_fillers = generate_gap_filler_messages(gaps, timestamps)
    
    print(f"Generated {len(gap_fillers)} gap filler messages:")
    for i, filler in enumerate(gap_fillers):
        msg = filler['message']
        print(f"  {i+1}. [{msg['sender']}] {msg['message'][:60]}...")
    
    # Load current dataset
    with open('public/journey_log.json', 'r') as f:
        messages = json.load(f)
    
    # Integrate gap fillers
    enhanced_messages = integrate_gap_fillers(messages, gap_fillers)
    
    # Save enhanced dataset
    with open('public/journey_log.json', 'w', encoding='utf-8') as f:
        json.dump(enhanced_messages, f, indent=2, ensure_ascii=False)
    
    print(f"\n✅ TIMELINE ENHANCEMENT COMPLETE")
    print(f"Original messages: {len(messages)}")
    print(f"Enhanced messages: {len(enhanced_messages)}")
    print(f"Added: {len(enhanced_messages) - len(messages)} proactive messages")
    print(f"Dataset saved to: public/journey_log.json")

if __name__ == "__main__":
    main()
