#!/usr/bin/env python3
"""
Quick Fix for Event Type Distribution
Transforms the current dataset to have realistic event distribution
"""

import json
from collections import Counter

def fix_event_distribution():
    """Fix the skewed event type distribution"""
    
    # Load current dataset
    with open('webapp/public/journey_log.json', 'r') as f:
        messages = json.load(f)
    
    print(f"Original dataset: {len(messages)} messages")
    
    # Current distribution
    current_dist = Counter(msg.get('eventType') for msg in messages)
    print("\nCurrent distribution:")
    for event_type, count in current_dist.most_common()[:5]:
        print(f"  {event_type}: {count} ({count/len(messages)*100:.1f}%)")
    
    # Define realistic event type mapping for "Progress Update" messages
    realistic_event_types = [
        "Team Check-in", "Health Metrics", "Protocol Review", "Recovery Analysis",
        "Performance Update", "Nutrition Progress", "Exercise Assessment", 
        "Sleep Analysis", "Stress Management", "Technology Update",
        "Lifestyle Integration", "Travel Preparation", "Family Update",
        "Business Integration", "Knowledge Sharing", "Goal Review",
        "Biomarker Analysis", "Intervention Planning", "Success Milestone",
        "Challenge Navigation", "Data Insight", "Protocol Adjustment",
        "Health Education", "Preventive Care", "Optimization Review",
        "Wellness Planning", "Recovery Optimization", "Performance Analysis"
    ]
    
    # Transform "Progress Update" messages to diverse types
    transformed_count = 0
    for i, message in enumerate(messages):
        if message.get('eventType') == 'Progress Update':
            # Only transform 85% to keep some "Progress Update" messages
            if i % 100 < 85:  # Transform 85% of Progress Update messages
                new_event_type = realistic_event_types[transformed_count % len(realistic_event_types)]
                message['eventType'] = new_event_type
                transformed_count += 1
    
    # Also enhance some messages with better content based on their new type
    enhance_message_content(messages)
    
    # Save improved dataset
    with open('webapp/public/journey_log.json', 'w', encoding='utf-8') as f:
        json.dump(messages, f, indent=2, ensure_ascii=False)
    
    # Show new distribution
    new_dist = Counter(msg.get('eventType') for msg in messages)
    print(f"\nNew distribution (top 10):")
    for event_type, count in new_dist.most_common()[:10]:
        print(f"  {event_type}: {count} ({count/len(messages)*100:.1f}%)")
    
    print(f"\n✅ Fixed event distribution! Now {len(new_dist)} unique event types")
    print(f"📊 Most common event type now represents {max(new_dist.values())/len(messages)*100:.1f}% (vs 82% before)")

def enhance_message_content(messages):
    """Enhance message content based on event type"""
    
    content_templates = {
        "Health Metrics": [
            "Your HRV trend shows consistent improvement over the past week.",
            "Blood pressure readings are stabilizing in the optimal range.",
            "Sleep quality metrics indicate excellent recovery patterns."
        ],
        "Recovery Analysis": [
            "Your recovery data suggests excellent adaptation to the current protocol.",
            "Strain and recovery balance is optimal for your training phase.",
            "Sleep architecture analysis shows improved deep sleep percentages."
        ],
        "Protocol Review": [
            "Current protocol effectiveness is exceeding expectations.",
            "Time to progress to the next phase of your optimization plan.",
            "Your adherence rate demonstrates excellent commitment to the process."
        ],
        "Performance Update": [
            "Cardiovascular capacity measurements show marked improvement.",
            "Strength benchmarks indicate steady progression across all lifts.",
            "Cognitive performance scores are trending positively."
        ]
    }
    
    enhanced_count = 0
    for message in messages:
        event_type = message.get('eventType')
        if event_type in content_templates:
            # Only enhance generic progress messages
            if len(message.get('message', '')) < 100:  # Generic short messages
                templates = content_templates[event_type]
                message['message'] = templates[enhanced_count % len(templates)]
                enhanced_count += 1

def main():
    print("🔧 Fixing event type distribution...")
    fix_event_distribution()
    print("🎉 Event distribution fixed!")

if __name__ == "__main__":
    main()
