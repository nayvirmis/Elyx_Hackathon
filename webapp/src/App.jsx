import React, { useState, useEffect } from "react";
import TimelineView from "./components/TimelineView";
import ConversationView from "./components/ConversationView";
import MetricsDashboard from "./components/MetricsDashboard";
import DecisionCard from "./components/DecisionCard";
import { Activity, Users, MessageCircle, TrendingUp } from "lucide-react";

function App() {
  const [messages, setMessages] = useState([]);
  const [selectedDecision, setSelectedDecision] = useState(null);
  const [selectedEventType, setSelectedEventType] = useState(null);
  const [filteredMessages, setFilteredMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("journey");

  // Load journey data
  useEffect(() => {
    const loadJourneyData = async () => {
      try {
        // In a real deployment, this would be an API call
        // For the hackathon, we'll simulate loading the local data
        const response = await fetch("/journey_log.json");
        if (response.ok) {
          const data = await response.json();
          setMessages(data);
          setFilteredMessages(data);
        } else {
          // Fallback: create sample data if file not accessible
          console.log("Loading sample data for demo...");
          setMessages(getSampleMessages());
          setFilteredMessages(getSampleMessages());
        }
      } catch (error) {
        console.log("Using sample data for demo:", error);
        setMessages(getSampleMessages());
        setFilteredMessages(getSampleMessages());
      } finally {
        setLoading(false);
      }
    };

    loadJourneyData();
  }, []);

  // Filter messages based on decision or event type
  useEffect(() => {
    if (selectedDecision) {
      const decisionMessages = messages.filter(
        (msg) => msg.decisionId === selectedDecision.id,
      );
      setFilteredMessages(decisionMessages);
    } else if (selectedEventType) {
      const eventMessages = messages.filter(
        (msg) => msg.eventType === selectedEventType,
      );
      setFilteredMessages(eventMessages);
    } else {
      setFilteredMessages(messages);
    }
  }, [selectedDecision, selectedEventType, messages]);

  // Handle timeline item clicks
  const handleTimelineClick = (item) => {
    if (item.type === "decision") {
      setSelectedDecision(item);
      setSelectedEventType(null);
    } else {
      setSelectedEventType(item.eventType);
      setSelectedDecision(null);
    }
  };

  // Calculate team metrics
  const getTeamMetrics = () => {
    const teamCounts = {};
    messages.forEach((msg) => {
      if (msg.sender !== "Rohan Patel") {
        teamCounts[msg.sender] = (teamCounts[msg.sender] || 0) + 1;
      }
    });
    return teamCounts;
  };

  // Reset filters
  const resetFilters = () => {
    setSelectedDecision(null);
    setSelectedEventType(null);
    setFilteredMessages(messages);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">
            Loading Rohan's Health Journey...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Activity className="h-8 w-8 text-primary-600" />
                <h1 className="text-2xl font-bold text-slate-900">
                  Elyx Journey Visualizer
                </h1>
              </div>
              <div className="hidden md:block text-sm text-slate-500">
                Team: Maverick and Goose | IIT Roorkee
              </div>
            </div>

            {/* Tab Navigation */}
            <nav className="flex space-x-1">
              {[
                { id: "journey", label: "Journey", icon: MessageCircle },
                { id: "metrics", label: "Metrics", icon: TrendingUp },
                { id: "team", label: "Team", icon: Users },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? "bg-primary-100 text-primary-700"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === "journey" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Timeline Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-lg border border-slate-200 h-[calc(100vh-12rem)] overflow-hidden">
                <div className="p-4 border-b border-slate-200">
                  <h2 className="text-lg font-semibold text-slate-900">
                    Journey Timeline
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {messages.length} total messages
                  </p>
                  {(selectedDecision || selectedEventType) && (
                    <button
                      onClick={resetFilters}
                      className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                    >
                      ← View All Messages
                    </button>
                  )}
                </div>
                <TimelineView
                  messages={messages}
                  onItemClick={handleTimelineClick}
                  selectedDecision={selectedDecision}
                  selectedEventType={selectedEventType}
                />
              </div>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-6">
              {/* Decision Card */}
              {selectedDecision && (
                <DecisionCard
                  decision={selectedDecision}
                  messages={filteredMessages}
                />
              )}

              {/* Conversation View */}
              <div className="bg-white rounded-xl shadow-lg border border-slate-200">
                <ConversationView
                  messages={filteredMessages}
                  highlightDecisionId={selectedDecision?.id}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "metrics" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Health Metrics Dashboard
              </h2>
              <MetricsDashboard messages={messages} />
            </div>
          </div>
        )}

        {activeTab === "team" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Team Performance Metrics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Object.entries(getTeamMetrics()).map(([member, count]) => (
                  <div key={member} className="bg-slate-50 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-900 text-sm mb-1">
                      {member}
                    </h3>
                    <p className="text-2xl font-bold text-primary-600">
                      {count}
                    </p>
                    <p className="text-xs text-slate-500">messages sent</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-primary-50 rounded-lg border border-primary-200">
                <h3 className="font-semibold text-primary-900 mb-2">
                  Team Engagement Summary
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-primary-700 font-medium">
                      Total Messages
                    </p>
                    <p className="text-2xl font-bold text-primary-900">
                      {messages.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-primary-700 font-medium">
                      Team Messages
                    </p>
                    <p className="text-2xl font-bold text-primary-900">
                      {
                        messages.filter((m) => m.sender !== "Rohan Patel")
                          .length
                      }
                    </p>
                  </div>
                  <div>
                    <p className="text-primary-700 font-medium">
                      Decision Points
                    </p>
                    <p className="text-2xl font-bold text-primary-900">
                      {
                        new Set(
                          messages.map((m) => m.decisionId).filter(Boolean),
                        ).size
                      }
                    </p>
                  </div>
                  <div>
                    <p className="text-primary-700 font-medium">
                      Journey Duration
                    </p>
                    <p className="text-2xl font-bold text-primary-900">
                      8 months
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

// Sample data for demo purposes
function getSampleMessages() {
  return [
    {
      messageId: "msg_0001",
      timestamp: "2025-11-01T08:30:00Z",
      sender: "Rohan Patel",
      senderRole: "Member",
      message:
        "Hi Ruby. My annual physical revealed elevated blood pressure (145/92) and concerning ApoB levels (125 mg/dL). My family has a history of heart disease and I need to take this seriously. Can Elyx help me address these issues proactively?",
      eventType: "Onboarding",
      decisionId: "decision_001",
    },
    {
      messageId: "msg_0002",
      timestamp: "2025-11-01T08:45:00Z",
      sender: "Ruby (Elyx Concierge)",
      senderRole: "Concierge",
      message:
        "Good morning Rohan! Thank you for reaching out to Elyx. I completely understand your concern, especially given your family history. These are exactly the kind of proactive health challenges we excel at addressing. I'm going to coordinate our entire team to support you.",
      eventType: "Onboarding",
      decisionId: "decision_001",
    },
    {
      messageId: "msg_0003",
      timestamp: "2025-11-01T09:00:00Z",
      sender: "Dr. Warren (Elyx Medical)",
      senderRole: "Medical Strategist",
      message:
        "Rohan, Dr. Warren here. I've reviewed your lab results and medical history. Your elevated blood pressure and ApoB levels are indeed concerning, but very manageable with the right approach. We'll need a comprehensive strategy targeting both cardiovascular risk factors.",
      eventType: "Medical Review",
      decisionId: "decision_001",
    },
  ];
}

export default App;
