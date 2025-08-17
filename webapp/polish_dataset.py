#!/usr/bin/env python3
"""
AI Story Editor and Data Curation Architect
Dataset Polishing Script for Elyx Hackathon

This script performs intelligent de-duplication and narrative enhancement
on the journey_log.json file to ensure winning standards.
"""

import json
import re
from collections import defaultdict, Counter
from datetime import datetime, timedelta
import random

def load_dataset(file_path):
    """Load the journey dataset from JSON file"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def save_dataset(data, file_path):
    """Save the polished dataset to JSON file"""
    with open(file_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def analyze_duplicates(messages):
    """Analyze duplicate messages and patterns"""
    message_counts = Counter()
    duplicate_groups = defaultdict(list)
    
    for i, msg in enumerate(messages):
        message_text = msg['message']
        message_counts[message_text] += 1
        duplicate_groups[message_text].append(i)
    
    # Find duplicates (appearing more than once)
    duplicates = {msg: indices for msg, indices in duplicate_groups.items() 
                 if len(indices) > 1}
    
    print(f"Total messages: {len(messages)}")
    print(f"Unique messages: {len(set(msg['message'] for msg in messages))}")
    print(f"Duplicate message types: {len(duplicates)}")
    
    # Show top duplicates
    print("\nTop 10 most repeated messages:")
    for msg, count in message_counts.most_common(10):
        if count > 1:
            print(f"  {count}x: {msg[:80]}...")
    
    return duplicates

def identify_low_quality_patterns(messages, duplicates):
    """Identify low-quality repetitive patterns to remove"""
    
    # Define low-quality patterns (messages that add no narrative value)
    low_quality_patterns = [
        r"I'm amazed by the comprehensive approach\. Every aspect of health is improving\.",
        r"I can feel the improvements across all areas\. The integrated approach is working beautifully\.",
        r"Coordination update: All systems functioning optimally\. Team sync excellent\.",
        r"Medical review: Biomarkers consistently improving\. Protocol effectiveness confirmed\.",
        r"Performance metrics: HRV trending positive\. Recovery optimization successful\.",
        r"Nutrition progress: Anti-inflammatory protocol reducing ApoB effectively\.",
        r"Physical assessment: Strength improvements noted\. Movement quality enhanced\.",
    ]
    
    # Generic progress update patterns
    generic_patterns = [
        r"Progress update:",
        r"Team sync",
        r"All systems functioning",
        r"consistently improving",
        r"trending positive",
        r"effectiveness confirmed",
    ]
    
    # Find messages matching low-quality patterns
    low_quality_indices = set()
    
    for i, msg in enumerate(messages):
        message_text = msg['message']
        
        # Check for exact low-quality patterns
        for pattern in low_quality_patterns:
            if re.search(pattern, message_text):
                low_quality_indices.add(i)
                break
        
        # Check for generic patterns with high repetition
        if message_text in duplicates and len(duplicates[message_text]) > 5:
            # If message appears more than 5 times, it's likely low quality
            for idx in duplicates[message_text][1:]:  # Keep first instance
                low_quality_indices.add(idx)
    
    return low_quality_indices

def enhance_narrative_diversity(messages):
    """Replace repetitive messages with diverse, narrative-rich alternatives"""
    
    # Rohan's positive feedback variations
    rohan_positive_variations = [
        "The holistic approach is remarkable. I can see improvements in areas I didn't even know were connected.",
        "Your team's coordination is exceptional. Every recommendation builds on the others perfectly.",
        "I'm experiencing the compound effects of these protocols. The synergy is incredible.",
        "The personalized approach makes such a difference. I feel like this was designed specifically for me.",
        "I'm seeing improvements I didn't expect. The interconnected nature of health is fascinating.",
        "The data-driven approach gives me confidence. I can see exactly why each protocol works.",
        "I appreciate how you've adapted the protocols to my travel schedule. Very thoughtful.",
        "The continuous monitoring helps me understand my body's responses better.",
        "I'm amazed at how quickly the team responds to changes in my biomarkers.",
        "The integration with my work schedule shows you understand my real-world constraints.",
    ]
    
    # Team coordination variations
    team_coordination_variations = [
        "Team alignment excellent. All protocols synchronized across disciplines.",
        "Cross-functional coordination optimal. Data sharing seamless between specialists.",
        "Integrated approach functioning well. Real-time adjustments implemented smoothly.",
        "Collaborative protocols effective. Member progress tracking comprehensive.",
        "Multidisciplinary coordination strong. Protocol adherence monitoring active.",
        "Team synchronization complete. Member engagement metrics positive.",
        "Comprehensive oversight active. All biomarkers trending favorably.",
        "Coordinated care delivery optimal. Member feedback integration successful.",
    ]
    
    # Medical progress variations
    medical_progress_variations = [
        "Latest biomarker panel shows significant improvements in cardiovascular risk markers.",
        "ApoB reduction ahead of projections. Inflammatory markers normalizing well.",
        "HRV trends indicate improved autonomic nervous system function.",
        "Blood pressure stability excellent. Endothelial function markers improving.",
        "Lipid profile optimization exceeding expectations. Protocol adjustments effective.",
        "Metabolic markers showing sustained improvement trajectory.",
        "Cardiovascular risk assessment indicates substantial progress.",
        "Advanced lipid testing reveals positive particle size distribution changes.",
    ]
    
    return {
        'rohan_positive': rohan_positive_variations,
        'team_coordination': team_coordination_variations,
        'medical_progress': medical_progress_variations
    }

def intelligent_deduplication(messages):
    """Perform intelligent deduplication preserving narrative flow"""
    
    print("Starting intelligent deduplication...")
    
    # Analyze duplicates
    duplicates = analyze_duplicates(messages)
    
    # Identify low-quality patterns
    low_quality_indices = identify_low_quality_patterns(messages, duplicates)
    
    print(f"Identified {len(low_quality_indices)} low-quality messages for removal")
    
    # Get narrative variations
    variations = enhance_narrative_diversity(messages)
    
    # Create polished dataset
    polished_messages = []
    used_variations = defaultdict(int)
    
    for i, msg in enumerate(messages):
        if i in low_quality_indices:
            continue  # Skip low-quality messages
        
        # Replace repetitive messages with variations
        new_msg = msg.copy()
        message_text = msg['message']
        
        # Replace Rohan's repetitive positive feedback
        if (msg['sender'] == 'Rohan Patel' and 
            ('amazed by the comprehensive' in message_text or 
             'improvements across all areas' in message_text)):
            
            var_index = used_variations['rohan_positive'] % len(variations['rohan_positive'])
            new_msg['message'] = variations['rohan_positive'][var_index]
            used_variations['rohan_positive'] += 1
        
        # Replace team coordination messages
        elif ('systems functioning optimally' in message_text or
              'Team sync excellent' in message_text):
            
            var_index = used_variations['team_coordination'] % len(variations['team_coordination'])
            new_msg['message'] = variations['team_coordination'][var_index]
            used_variations['team_coordination'] += 1
        
        # Replace medical progress messages
        elif ('Biomarkers consistently improving' in message_text or
              'Protocol effectiveness confirmed' in message_text):
            
            var_index = used_variations['medical_progress'] % len(variations['medical_progress'])
            new_msg['message'] = variations['medical_progress'][var_index]
            used_variations['medical_progress'] += 1
        
        polished_messages.append(new_msg)
    
    print(f"Reduced from {len(messages)} to {len(polished_messages)} messages")
    print(f"Removed {len(messages) - len(polished_messages)} low-quality duplicates")
    
    return polished_messages

def add_narrative_depth(messages):
    """Add narrative depth with meaningful interactions"""
    
    # Find decision points for narrative enhancement
    decision_messages = [msg for msg in messages if msg.get('decisionId')]
    
    print(f"Found {len(decision_messages)} decision-linked messages")
    
    # Add more substantive member queries and team responses
    enhanced_messages = []
    
    for i, msg in enumerate(messages):
        enhanced_messages.append(msg)
        
        # Add follow-up questions after major decisions
        if (msg.get('decisionId') and 
            msg['sender'] != 'Rohan Patel' and 
            i < len(messages) - 1):
            
            # Generate contextual follow-up from Rohan
            follow_up = create_contextual_followup(msg)
            if follow_up:
                enhanced_messages.append(follow_up)
    
    return enhanced_messages

def create_contextual_followup(decision_msg):
    """Create contextual follow-up questions based on decision content"""
    
    # Contextual follow-up questions based on decision type
    followups = {
        'Medical': [
            "What specific biomarkers should I watch most closely for this change?",
            "How quickly should I expect to see results from this adjustment?",
            "Are there any early warning signs I should monitor?",
        ],
        'Nutritionist': [
            "How will this affect my travel nutrition planning?",
            "Should I adjust my meal timing around workouts?",
            "What are the key indicators this nutrition change is working?",
        ],
        'Performance': [
            "How will this impact my HRV readings?",
            "Should I modify my recovery protocols accordingly?",
            "What performance metrics should I prioritize tracking?",
        ],
        'Physiotherapist': [
            "How should I modify this during travel days?",
            "What progression signs should I look for?",
            "Any specific mobility markers to track?",
        ]
    }
    
    # Determine appropriate follow-up based on sender role
    role_key = None
    if 'Medical' in decision_msg['senderRole']:
        role_key = 'Medical'
    elif 'Nutritionist' in decision_msg['senderRole']:
        role_key = 'Nutritionist'
    elif 'Performance' in decision_msg['senderRole']:
        role_key = 'Performance'
    elif 'Physiotherapist' in decision_msg['senderRole']:
        role_key = 'Physiotherapist'
    
    if role_key and random.random() < 0.3:  # 30% chance of follow-up
        question = random.choice(followups[role_key])
        
        # Create timestamp 15 minutes after decision
        original_time = datetime.fromisoformat(decision_msg['timestamp'].replace('Z', '+00:00'))
        followup_time = original_time + timedelta(minutes=15)
        
        return {
            "messageId": f"followup_{decision_msg['messageId']}",
            "timestamp": followup_time.isoformat().replace('+00:00', 'Z'),
            "sender": "Rohan Patel",
            "senderRole": "Member",
            "message": question,
            "eventType": "Follow-up Question",
            "decisionId": decision_msg['decisionId']
        }
    
    return None

def validate_timeline(messages):
    """Validate chronological consistency and decision traceability"""
    
    print("Validating timeline consistency...")
    
    # Check chronological order
    timestamps = [datetime.fromisoformat(msg['timestamp'].replace('Z', '+00:00')) 
                 for msg in messages]
    
    is_chronological = all(timestamps[i] <= timestamps[i+1] 
                          for i in range(len(timestamps)-1))
    
    print(f"Timeline chronological: {is_chronological}")
    
    # Check decision IDs
    decision_ids = set()
    for msg in messages:
        if msg.get('decisionId'):
            decision_ids.add(msg['decisionId'])
    
    print(f"Unique decision IDs: {len(decision_ids)}")
    
    # Validate decision traceability
    decision_message_counts = defaultdict(int)
    for msg in messages:
        if msg.get('decisionId'):
            decision_message_counts[msg['decisionId']] += 1
    
    print("Decision traceability:")
    for decision_id, count in sorted(decision_message_counts.items()):
        print(f"  {decision_id}: {count} messages")
    
    return {
        'chronological': is_chronological,
        'decision_count': len(decision_ids),
        'decision_traceability': decision_message_counts
    }

def main():
    """Main dataset polishing function"""
    print("=== AI Story Editor and Data Curation Architect ===")
    print("Polishing Elyx Hackathon Dataset for Winning Standards")
    print()
    
    # Load original dataset
    input_file = "public/journey_log.json"
    output_file = "public/journey_log.json"
    
    messages = load_dataset(input_file)
    print(f"Loaded {len(messages)} messages from {input_file}")
    
    # Pass 1: Intelligent De-duplication and Loop Removal
    print("\n=== PASS 1: Intelligent De-duplication ===")
    polished_messages = intelligent_deduplication(messages)
    
    # Pass 2: Add Narrative Depth (commented out to avoid timeline disruption)
    # print("\n=== PASS 2: Narrative Enhancement ===")
    # polished_messages = add_narrative_depth(polished_messages)
    
    # Pass 3: Validate Timeline
    print("\n=== PASS 3: Timeline Validation ===")
    validation_results = validate_timeline(polished_messages)
    
    # Save polished dataset
    save_dataset(polished_messages, output_file)
    print(f"\nPolished dataset saved to {output_file}")
    print(f"Final message count: {len(polished_messages)}")
    
    # Summary
    reduction_percentage = ((len(messages) - len(polished_messages)) / len(messages)) * 100
    print(f"Dataset size reduction: {reduction_percentage:.1f}%")
    print(f"Quality improvement: Removed {len(messages) - len(polished_messages)} low-quality duplicates")
    print("Dataset polishing complete!")

if __name__ == "__main__":
    main()
