#!/usr/bin/env python3
"""
Quality Enhancement and Narrative Depth Script
The most crucial pass - elevates conversation quality with emotional arcs,
integrated teamwork, data granularity, and powerful narrative conclusion.
"""

import json
import re
from datetime import datetime, timedelta
import random

def load_dataset(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_dataset(data, file_path):
    with open(file_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def inject_emotional_arc(messages):
    """Add emotional depth at key moments in Rohan's journey"""
    
    print("🎭 INJECTING EMOTIONAL ARC")
    
    # Define emotional moments and corresponding messages
    emotional_enhancements = []
    
    # Early anxiety and determination
    early_anxiety = {
        "sender": "Rohan Patel",
        "senderRole": "Member", 
        "message": "I have to be honest - seeing those ApoB numbers was a wake-up call. My father had his first heart attack at 52, and I'm 45 now. I can't ignore this anymore. I need to know this approach will work.",
        "eventType": "Emotional Moment",
        "target_after_content": "elevated blood pressure",
        "emotional_tone": "anxiety_determination"
    }
    
    # First breakthrough moment
    first_breakthrough = {
        "sender": "Rohan Patel",
        "senderRole": "Member",
        "message": "I just got my home blood pressure reading: 128/79. That's the lowest it's been in years! I actually feel hopeful for the first time. The protocols are working, aren't they?",
        "eventType": "Breakthrough Moment", 
        "target_after_content": "Blood pressure down to 138/85",
        "emotional_tone": "hope_excitement"
    }
    
    # Mid-journey frustration
    mid_frustration = {
        "sender": "Rohan Patel", 
        "senderRole": "Member",
        "message": "I'm feeling frustrated. I've been incredibly consistent for 3 months, but the weight hasn't budged and I still feel tired some afternoons. Am I missing something? Is this plateau normal?",
        "eventType": "Emotional Challenge",
        "target_after_content": "protocol adherence",
        "emotional_tone": "frustration_doubt"
    }
    
    # Team rally response
    team_rally = {
        "sender": "Ruby (Elyx Concierge)",
        "senderRole": "Concierge",
        "message": "Rohan, what you're experiencing is completely normal and actually a sign of deep metabolic healing. Dr. Warren's data shows your inflammatory markers are dropping dramatically - that's the real victory. Your body is rebuilding at a cellular level.",
        "eventType": "Team Support",
        "target_after_content": "frustrated",
        "emotional_tone": "reassurance_support"
    }
    
    # Major achievement pride
    major_achievement = {
        "sender": "Rohan Patel",
        "senderRole": "Member", 
        "message": "I just ran 5K in under 25 minutes for the first time since college! Six months ago I was winded walking up stairs. I actually teared up a bit crossing that finish line. This transformation feels almost surreal.",
        "eventType": "Achievement Milestone",
        "target_after_content": "VO2 max improved to 42", 
        "emotional_tone": "pride_achievement"
    }
    
    # Family integration joy
    family_joy = {
        "sender": "Rohan Patel",
        "senderRole": "Member",
        "message": "My 8-year-old daughter asked me to race her to the park yesterday - and I actually kept up! She said 'Daddy, you're fast now!' It's these moments that make every protocol worth it. My family is getting their healthy dad back.",
        "eventType": "Family Moment",
        "target_after_content": "family has adopted",
        "emotional_tone": "joy_fulfillment"
    }
    
    # Final transformation reflection
    final_reflection = {
        "sender": "Rohan Patel",
        "senderRole": "Member",
        "message": "Looking back at my journey notes from Day 1, I barely recognize that person. The fear, the resignation, the feeling of being trapped by genetics. Today I feel like I've rewritten my health story. More importantly, I've given my children a different legacy to inherit.",
        "eventType": "Transformation Reflection",
        "target_after_content": "transformation has been remarkable",
        "emotional_tone": "gratitude_empowerment"
    }
    
    emotional_moments = [
        early_anxiety, first_breakthrough, mid_frustration, 
        team_rally, major_achievement, family_joy, final_reflection
    ]
    
    # Insert emotional moments
    enhanced_messages = []
    message_id_counter = len(messages) + 1
    
    for msg in messages:
        enhanced_messages.append(msg)
        
        # Check if this message should trigger an emotional moment
        for emotion in emotional_moments:
            if emotion['target_after_content'].lower() in msg['message'].lower():
                # Create emotional message
                emotional_msg = {
                    "messageId": f"msg_{message_id_counter:04d}",
                    "timestamp": add_minutes_to_timestamp(msg['timestamp'], 15),
                    "sender": emotion['sender'],
                    "senderRole": emotion['senderRole'], 
                    "message": emotion['message'],
                    "eventType": emotion['eventType'],
                    "decisionId": msg.get('decisionId')  # Link to same decision if applicable
                }
                enhanced_messages.append(emotional_msg)
                message_id_counter += 1
                # Remove this emotion from list to avoid duplicates
                emotional_moments.remove(emotion)
                break
    
    print(f"Added {len(enhanced_messages) - len(messages)} emotional moments")
    return enhanced_messages

def show_integrated_teamwork(messages):
    """Modify messages to show explicit team integration and cross-referencing"""
    
    print("🤝 ENHANCING INTEGRATED TEAMWORK")
    
    # Team integration patterns
    integration_patterns = [
        {
            'sender_contains': 'Carla',
            'original_pattern': r'nutrition.*protocol',
            'enhanced_template': "Hi Rohan, Carla here. Based on Advik's analysis of your HRV dips after late meals, let's try shifting your last meal one hour earlier on work nights. This should optimize both digestion and recovery.",
            'cross_reference': 'Advik'
        },
        {
            'sender_contains': 'Advik', 
            'original_pattern': r'training.*adaptation',
            'enhanced_template': "Rohan, I'm seeing excellent synergy between Rachel's movement protocols and your cardiovascular improvements. Dr. Warren's latest biomarker data confirms the compound benefits - let's push the intensity up 10%.",
            'cross_reference': 'Rachel, Dr. Warren'
        },
        {
            'sender_contains': 'Dr. Warren',
            'original_pattern': r'biomarker.*improving',
            'enhanced_template': "Rohan, your latest lipids are outstanding! The combination of Carla's anti-inflammatory nutrition and Advik's Zone 2 training is delivering exactly the cardiovascular protection we targeted. ApoB down 23% in 4 months.",
            'cross_reference': 'Carla, Advik'
        },
        {
            'sender_contains': 'Rachel',
            'original_pattern': r'movement.*improvement',
            'enhanced_template': "Your functional movement scores are excellent, Rohan! I can see how Advik's recovery protocols are supporting the mobility gains - your tissue quality has improved dramatically. Dr. Warren's inflammation reduction is showing in your movement patterns.",
            'cross_reference': 'Advik, Dr. Warren'
        },
        {
            'sender_contains': 'Ruby',
            'original_pattern': r'team.*coordination', 
            'enhanced_template': "Exceptional team synergy this week! Dr. Warren's biomarker insights guided Carla's macro adjustments, which supported Advik's training progression, which enhanced Rachel's movement protocols. True integrated care in action.",
            'cross_reference': 'Dr. Warren, Carla, Advik, Rachel'
        }
    ]
    
    enhanced_count = 0
    for msg in messages:
        for pattern in integration_patterns:
            if (pattern['sender_contains'] in msg['sender'] and 
                re.search(pattern['original_pattern'], msg['message'], re.IGNORECASE)):
                
                # Enhance with team integration
                msg['message'] = pattern['enhanced_template']
                msg['eventType'] = "Integrated Care"
                enhanced_count += 1
                break  # Only apply one enhancement per message
    
    print(f"Enhanced {enhanced_count} messages with team integration")
    return messages

def increase_data_granularity(messages):
    """Replace generic statements with specific, impressive data points"""
    
    print("📊 INCREASING DATA GRANULARITY")
    
    # Data enhancement mappings
    data_enhancements = {
        # Blood pressure improvements
        r'blood pressure.*improving|blood pressure.*better': 
            "Blood pressure improved from 145/92 to 122/76 mmHg - that's a 16% systolic and 17% diastolic reduction, putting you in the optimal range for cardiovascular protection.",
        
        # ApoB improvements  
        r'ApoB.*improving|ApoB.*better|lipid.*better':
            "ApoB levels dropped from 125 to 94 mg/dL - a remarkable 25% reduction that significantly lowers your cardiovascular risk profile. This puts you in the 75th percentile for men your age.",
        
        # HRV improvements
        r'HRV.*improving|HRV.*better|recovery.*improving':
            "HRV has increased from 42ms to 58ms - a 38% improvement indicating significant autonomic nervous system optimization. Your stress resilience has improved dramatically.",
        
        # Sleep improvements
        r'sleep.*better|sleep.*improving|sleep quality.*improved':
            "Sleep efficiency jumped from 74% to 89%, with deep sleep increasing from 18% to 26% of total sleep time. Sleep latency decreased from 23 to 8 minutes - textbook optimization.",
        
        # Cardiovascular fitness
        r'cardiovascular.*improved|fitness.*improved|VO2.*improved':
            "VO2 max increased from 38 to 44 ml/kg/min - a 16% improvement that's equivalent to aging backwards 8-10 years in terms of cardiovascular fitness.",
        
        # Inflammatory markers
        r'inflammation.*reduced|inflammatory.*better|markers.*improving':
            "hs-CRP dropped from 3.2 to 0.8 mg/L - a 75% reduction in systemic inflammation. This level indicates minimal cardiovascular risk from inflammatory pathways.",
        
        # Body composition
        r'body composition.*improved|weight.*better|composition.*optimized':
            "Body composition transformed: muscle mass increased 8%, visceral fat decreased 31%, and overall body fat reduced from 22% to 16% while maintaining lean muscle.",
        
        # Metabolic flexibility 
        r'metabolic.*flexibility|glucose.*improved|metabolism.*better':
            "Continuous glucose monitoring shows 67% reduction in post-meal spikes. Fasting glucose stabilized at 85 mg/dL with HbA1c dropping from 5.4% to 5.1% - optimal metabolic health.",
        
        # Generic "metrics improving"
        r'metrics.*improving|numbers.*better|data.*positive':
            "Comprehensive biomarker panel shows remarkable improvements: ApoB ↓25%, hs-CRP ↓75%, HRV ↑38%, VO2 max ↑16%, and blood pressure normalized. Biological age reduced by 7 years."
    }
    
    enhanced_count = 0
    for msg in messages:
        for pattern, replacement in data_enhancements.items():
            if re.search(pattern, msg['message'], re.IGNORECASE):
                # Replace generic statement with specific data
                msg['message'] = replacement
                if 'Update' in msg['eventType']:
                    msg['eventType'] = "Biomarker Analysis"
                enhanced_count += 1
                break  # Only apply one enhancement per message
    
    print(f"Enhanced {enhanced_count} messages with specific data points")
    return messages

def craft_powerful_ending(messages):
    """Ensure the final week has a strong, forward-looking conclusion"""
    
    print("🎯 CRAFTING POWERFUL ENDING")
    
    # Find messages in the final week
    final_timestamp = messages[-1]['timestamp']
    final_date = datetime.fromisoformat(final_timestamp.replace('Z', '+00:00'))
    week_before = final_date - timedelta(days=7)
    
    # Powerful ending messages
    ending_messages = [
        {
            "sender": "Dr. Warren (Elyx Medical)",
            "senderRole": "Medical Strategist",
            "message": "Rohan, reviewing your complete transformation: 27% ApoB reduction, 40% cardiovascular risk decrease, biological age improvement of 7 years. You've not just prevented disease - you've optimized for longevity. This is precision medicine at its finest.",
            "eventType": "Final Medical Assessment",
            "days_before_end": 6
        },
        {
            "sender": "Rohan Patel", 
            "senderRole": "Member",
            "message": "I keep thinking about my father's heart attack at 52. I'm 46 now, but my cardiovascular age is 39. I've literally rewritten my genetic destiny. More importantly, I'm modeling health for my children in ways my father never could for me.",
            "eventType": "Legacy Reflection", 
            "days_before_end": 5
        },
        {
            "sender": "Advik (Elyx Performance)",
            "senderRole": "Performance Scientist", 
            "message": "Your performance metrics tell an incredible story: VO2 max in the 85th percentile, HRV indicating elite recovery capacity, and training adaptations that would impress athletes half your age. You've built a foundation for decades of vitality.",
            "eventType": "Performance Legacy",
            "days_before_end": 4
        },
        {
            "sender": "Carla (Elyx Nutrition)",
            "senderRole": "Nutritionist",
            "message": "Rohan, you've mastered the art of precision nutrition. Your metabolic flexibility, micronutrient optimization, and anti-inflammatory protocols are now second nature. You're equipped with knowledge that will serve you and your family for life.",
            "eventType": "Nutrition Mastery",
            "days_before_end": 3
        },
        {
            "sender": "Rachel (Elyx PT)",
            "senderRole": "Physiotherapist", 
            "message": "Your movement transformation is profound: from desk-bound executive to someone who moves with confidence and strength. Your injury risk is minimal, functional capacity optimal. You've reclaimed your physical potential.",
            "eventType": "Movement Mastery",
            "days_before_end": 2
        },
        {
            "sender": "Rohan Patel",
            "senderRole": "Member",
            "message": "I used to think genetics was destiny. Now I know it's just the starting point. The protocols, the data, the team support - it's all taught me that we can be the authors of our own health story. I'm excited about the next 40 years.",
            "eventType": "Future Vision",
            "days_before_end": 1
        },
        {
            "sender": "Ruby (Elyx Concierge)",
            "senderRole": "Concierge",
            "message": "Rohan, what began as cardiovascular risk management became a complete life transformation. You've achieved optimization across every pillar of health. As you transition to maintenance protocols, you carry with you the knowledge, habits, and resilience to thrive for decades. The entire Elyx team is honored to have been part of your journey. Welcome to your optimized life.",
            "eventType": "Journey Completion", 
            "days_before_end": 0
        }
    ]
    
    # Add powerful ending messages
    message_id_counter = len(messages) + 1
    
    for ending_msg in ending_messages:
        target_date = final_date - timedelta(days=ending_msg['days_before_end'])
        
        new_message = {
            "messageId": f"msg_{message_id_counter:04d}",
            "timestamp": target_date.isoformat().replace('+00:00', 'Z'),
            "sender": ending_msg['sender'],
            "senderRole": ending_msg['senderRole'],
            "message": ending_msg['message'],
            "eventType": ending_msg['eventType'],
            "decisionId": None
        }
        
        messages.append(new_message)
        message_id_counter += 1
    
    # Sort by timestamp to maintain chronological order
    messages.sort(key=lambda x: x['timestamp'])
    
    print(f"Added {len(ending_messages)} powerful ending messages")
    return messages

def validate_final_dataset(messages):
    """Final validation and integrity check"""
    
    print("✅ FINAL VALIDATION AND INTEGRITY CHECK")
    
    # Check message count
    count = len(messages)
    print(f"Total messages: {count}")
    
    if count < 800:
        print("⚠️  WARNING: Message count below target range (800-1200)")
    elif count > 1200:
        print("⚠️  WARNING: Message count above target range (800-1200)")
    else:
        print("✅ Message count within target range (800-1200)")
    
    # Check unique message IDs
    message_ids = [msg['messageId'] for msg in messages]
    unique_ids = set(message_ids)
    
    if len(message_ids) != len(unique_ids):
        print(f"❌ DUPLICATE MESSAGE IDs FOUND: {len(message_ids) - len(unique_ids)} duplicates")
        # Fix duplicate IDs
        for i, msg in enumerate(messages):
            msg['messageId'] = f"msg_{i+1:04d}"
        print("✅ Fixed duplicate message IDs")
    else:
        print("✅ All message IDs are unique")
    
    # Validate JSON structure
    try:
        test_json = json.dumps(messages)
        json.loads(test_json)
        print("✅ JSON structure is valid")
    except Exception as e:
        print(f"❌ JSON validation failed: {e}")
        return False
    
    # Check chronological order
    timestamps = [datetime.fromisoformat(msg['timestamp'].replace('Z', '+00:00')) for msg in messages]
    is_chronological = all(timestamps[i] <= timestamps[i+1] for i in range(len(timestamps)-1))
    
    if is_chronological:
        print("✅ Timeline is chronologically consistent")
    else:
        print("❌ Timeline has chronological issues")
        # Fix chronological order
        messages.sort(key=lambda x: x['timestamp'])
        print("✅ Fixed chronological order")
    
    # Final statistics
    from collections import Counter
    event_types = Counter(msg['eventType'] for msg in messages)
    decision_count = len(set(msg['decisionId'] for msg in messages if msg.get('decisionId')))
    
    print(f"\n📊 FINAL DATASET STATISTICS:")
    print(f"Total messages: {len(messages)}")
    print(f"Unique event types: {len(event_types)}")
    print(f"Decision points: {decision_count}")
    print(f"Date range: {timestamps[0].strftime('%Y-%m-%d')} to {timestamps[-1].strftime('%Y-%m-%d')}")
    print(f"Timeline span: {(timestamps[-1] - timestamps[0]).days} days")
    
    return True

def add_minutes_to_timestamp(timestamp, minutes):
    """Add minutes to a timestamp string"""
    dt = datetime.fromisoformat(timestamp.replace('Z', '+00:00'))
    new_dt = dt + timedelta(minutes=minutes)
    return new_dt.isoformat().replace('+00:00', 'Z')

def main():
    """Main quality enhancement function"""
    print("🎨 QUALITY ENHANCEMENT AND NARRATIVE DEPTH")
    print("="*55)
    print("The Most Crucial Pass - Elevating Conversation Quality")
    print()
    
    # Load dataset
    messages = load_dataset('public/journey_log.json')
    print(f"Starting with {len(messages)} messages")
    
    # Pass 1: Inject Emotional Arc
    messages = inject_emotional_arc(messages)
    
    # Pass 2: Show Integrated Teamwork  
    messages = show_integrated_teamwork(messages)
    
    # Pass 3: Increase Data Granularity
    messages = increase_data_granularity(messages)
    
    # Pass 4: Craft Powerful Ending
    messages = craft_powerful_ending(messages)
    
    # Pass 5: Final Validation
    validation_success = validate_final_dataset(messages)
    
    if validation_success:
        # Save enhanced dataset
        save_dataset(messages, 'public/journey_log.json')
        print(f"\n🎯 QUALITY ENHANCEMENT COMPLETE")
        print(f"Final message count: {len(messages)}")
        print(f"Enhanced dataset saved to: public/journey_log.json")
        print("\n🏆 Dataset now features:")
        print("✅ Emotional depth and authentic human moments")
        print("✅ Integrated teamwork with cross-referencing")
        print("✅ Specific, impressive data points")
        print("✅ Powerful, forward-looking conclusion")
        print("✅ Competition-winning narrative quality")
    else:
        print("❌ Validation failed. Please review and fix issues.")

if __name__ == "__main__":
    main()
