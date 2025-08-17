# 🏗️ Project Architecture - Elyx Journey Visualizer

## 📊 **Complete Project Structure**

```
elyx-hackathon-project/
├── 📁 data/                                    # Core Dataset & Scripts
│   ├── 📄 journey_log.json                     # Production dataset (945 messages)
│   ├── 🐍 create_balanced_dataset.py           # Initial dataset generator
│   ├── 🐍 fix_event_distribution.py            # Event distribution optimizer
│   └── 📄 README.md                            # Data directory documentation
├── 📁 prompts/                                 # AI Development Transparency
│   ├── 📄 01_Data_Generation_Prompt.md         # Dataset creation strategy
│   ├── 📄 02_Documentation_Prompt.md           # Documentation approach
│   ├── 📄 03_Video_Script.md                   # Demo video walkthrough
│   ├── 📄 04_Technical_Architecture_Planning.md # React component planning
│   ├── 📄 05_Data_Quality_Enhancement.md       # Data curation strategy
│   ├── 📄 06_UI_UX_Design_Guidance.md          # Healthcare interface design
│   ├── 📄 07_Performance_Optimization.md       # React optimization techniques
│   ├── 📄 08_Deployment_Strategy.md            # Production deployment planning
│   ├── 📄 09_Healthcare_Domain_Research.md     # Medical accuracy validation
│   └── 📄 README.md                            # Prompt strategy overview
├── 📁 webapp/                                  # React Application Core
│   ├── 📁 src/                                 # Source Code
│   │   ├── 📄 App.jsx                          # Main application controller
│   │   ├── 📄 main.jsx                         # React application entry point
│   │   ├── 📄 index.css                        # Global styles and Tailwind imports
│   │   └── 📁 components/                      # React Components
│   │       ├── 📄 TimelineView.jsx             # Interactive journey timeline
│   │       ├── 📄 ConversationView.jsx         # WhatsApp-style message interface
│   │       ├── 📄 MetricsDashboard.jsx         # Health data visualization
│   │       └── 📄 DecisionCard.jsx             # Decision analysis cards
│   ├── 📁 public/                              # Static Assets
│   │   ├── 📄 journey_log.json                 # Production dataset copy
│   │   └── 📄 demo-data.json                   # Fallback sample data
│   ├── 📁 dist/                                # Production Build Output
│   │   ├── 📄 index.html                       # Built HTML entry point
│   │   ├── 📄 journey_log.json                 # Built dataset
│   │   └── 📁 assets/                          # Optimized JS/CSS bundles
│   ├── 📄 package.json                         # Dependencies and build scripts
│   ├── 📄 vite.config.js                       # Vite build configuration
│   ├── 📄 tailwind.config.js                   # Tailwind CSS customization
│   ├── 📄 postcss.config.js                    # CSS processing configuration
│   ├── 📄 index.html                           # Development HTML template
│   └── 🐍 data enhancement scripts/            # Dataset polishing tools
├── 📄 .gitignore                               # Version control exclusions
├── 📄 Problem_Statement.md                     # Original hackathon requirements
├── 📄 Rohan_Journey_Narrative.md              # 8-month health journey specification
├── 📄 README.md                               # Primary project documentation
├── 📄 PROJECT_STRUCTURE.md                    # This architecture overview
└── 📄 CONSISTENCY_AUDIT_REPORT.md             # Final quality assurance report
```

## ⚛️ **React Application Architecture**

### **Core Application (`App.jsx`)**
Central state management hub that orchestrates data loading, tab navigation, and component communication through props and state lifting.

### **Component Breakdown**

#### **🕐 TimelineView.jsx**
Interactive timeline component that renders chronological journey events with decision highlighting and filtering capabilities.

#### **💬 ConversationView.jsx** 
WhatsApp-style messaging interface with automatic scrolling, decision highlighting, and team member avatar integration.

#### **📊 MetricsDashboard.jsx**
Comprehensive health data visualization using Recharts library with progress tracking, travel analysis, and team performance analytics.

#### **🎯 DecisionCard.jsx**
Evidence-based decision analysis component that displays rationale, supporting data, participants, and outcomes for selected decisions.

## 🛠️ **Technology Integration**

### **Frontend Stack**
- **React 18.2.0** - Modern functional components with hooks
- **Vite 4.4.5** - Lightning-fast development and optimized builds
- **Tailwind CSS 3.3.3** - Utility-first responsive design system
- **Recharts 2.8.0** - Professional data visualization library
- **Lucide React 0.263.1** - Beautiful, consistent icon system

### **Development Tools**
- **ESLint** - Code quality and consistency enforcement
- **PostCSS & Autoprefixer** - CSS processing and browser compatibility
- **Prettier** - Automated code formatting for professional standards

## 📊 **Data Architecture**

### **Dataset Structure**
- **945 total messages** across 8-month timeline
- **49 decision points** with complete traceability
- **JSON schema** with messageId, timestamp, sender, decisionId linking
- **6 Elyx specialists + member** with authentic communication patterns

### **Data Flow**
1. **Loading**: Async fetch from `/journey_log.json` with fallback handling
2. **Processing**: Component-level filtering and decision linking
3. **Visualization**: Real-time highlighting and timeline synchronization
4. **Interaction**: Click-to-filter with smooth scrolling and state updates

## 🎯 **Component Communication**

### **State Management Pattern**
- **App.jsx** maintains global state (messages, selectedDecision, activeTab)
- **Props flowing down** for data and configuration
- **Event callbacks flowing up** for user interactions
- **useEffect hooks** for side effects and data synchronization

### **Key State Variables**
- `messages` - Complete dataset loaded from JSON
- `filteredMessages` - Subset based on decision/event filtering  
- `selectedDecision` - Currently highlighted decision ID
- `activeTab` - Current view (journey/metrics/team)

## 🏆 **Architecture Strengths**

### **Scalability**
- **Modular component design** enables easy feature additions
- **Performance optimized** with React.memo and useMemo hooks
- **Responsive layout** adapts to all device sizes

### **Maintainability** 
- **Clear separation of concerns** between data, logic, and presentation
- **Consistent naming conventions** and professional code standards
- **Comprehensive documentation** and component comments

### **User Experience**
- **Intuitive navigation** with familiar interface patterns
- **Smooth interactions** with optimized scrolling and highlighting
- **Professional healthcare aesthetic** appropriate for clinical environments

---

*This architecture demonstrates production-ready React development practices suitable for enterprise healthcare applications.*
