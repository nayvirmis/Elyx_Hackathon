# 📊 Dataset & Data Generation Scripts

This directory contains the final dataset and the scripts used to generate it for the Elyx Hackathon submission.

## 📄 Files

### **Final Dataset**

- **`journey_log.json`** - The complete 1,000-message dataset for Rohan's 8-month health journey
  - 65 unique event types with balanced distribution
  - 24 decision points with full traceability
  - Professional healthcare conversations
  - Perfect schema compliance

### **Generation Scripts**

- **`create_balanced_dataset.py`** - Main dataset generator with realistic event distribution
- **`fix_event_distribution.py`** - Script to fix skewed event type distribution

## 📊 Dataset Quality

- **Total Messages**: 1,000
- **Date Range**: November 2025 - June 2026 (8 months)
- **Event Types**: 65 unique types (max 12.5% frequency)
- **Decision Points**: 24 with complete traceability
- **Team Balance**: Even distribution across 6 specialists + member

## 🛠️ Usage

### Generate New Dataset

```bash
python3 create_balanced_dataset.py
```

### Fix Event Distribution (if needed)

```bash
python3 fix_event_distribution.py
```

## 📈 Event Distribution Highlights

- **Progress Update**: 125 (12.5%) - Reasonable frequency
- **Team Check-in**: 55 (5.5%) - Regular coordination
- **Travel Preparation**: 34 (3.4%) - Multiple trips
- **Health Metrics**: 25 (2.5%) - Data analysis
- **And 60+ other diverse event types**

## 🎯 Schema Compliance

Each message follows the exact required format:

```json
{
  "messageId": "msg_0001",
  "timestamp": "2025-11-01T08:30:00Z",
  "sender": "Sender Name",
  "senderRole": "Role",
  "message": "Message content",
  "eventType": "Event Category",
  "decisionId": "decision_001" // Optional
}
```

This dataset powers the React web application's "Why" feature and timeline visualization.
