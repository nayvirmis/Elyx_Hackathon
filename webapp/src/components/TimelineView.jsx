import React, { useMemo } from "react";
import {
  Calendar,
  Activity,
  MessageCircle,
  TrendingUp,
  Plane,
  Dumbbell,
  Apple,
  Stethoscope,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react";

const TimelineView = ({
  messages,
  onItemClick,
  selectedDecision,
  selectedEventType,
}) => {
  // Process messages into timeline items
  const timelineItems = useMemo(() => {
    const items = [];
    const decisions = new Map();
    const eventGroups = new Map();

    // Extract decision points
    messages.forEach((msg) => {
      if (msg.decisionId) {
        if (!decisions.has(msg.decisionId)) {
          decisions.set(msg.decisionId, {
            id: msg.decisionId,
            type: "decision",
            timestamp: msg.timestamp,
            title: getDecisionTitle(msg.decisionId, messages),
            messages: [],
          });
        }
        decisions.get(msg.decisionId).messages.push(msg);
      }
    });

    // Group events by type and date
    messages.forEach((msg) => {
      const date = msg.timestamp.split("T")[0];
      const eventKey = `${msg.eventType}-${date}`;

      if (!eventGroups.has(eventKey)) {
        eventGroups.set(eventKey, {
          type: "event",
          eventType: msg.eventType,
          timestamp: msg.timestamp,
          title: msg.eventType,
          count: 0,
          icon: getEventIcon(msg.eventType),
        });
      }
      eventGroups.get(eventKey).count++;
    });

    // Combine and sort
    items.push(...Array.from(decisions.values()));
    items.push(...Array.from(eventGroups.values()));

    return items.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  }, [messages]);

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "2-digit",
    });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="timeline-container h-full overflow-y-auto scrollbar-thin">
      <div className="relative p-4">
        {timelineItems.map((item, index) => {
          const isSelected =
            (item.type === "decision" && selectedDecision?.id === item.id) ||
            (item.type === "event" && selectedEventType === item.eventType);

          const isDecision = item.type === "decision";

          return (
            <div
              key={item.id || `${item.eventType}-${item.timestamp}`}
              className={`timeline-item relative pb-6 cursor-pointer transition-all duration-200 ${
                index === timelineItems.length - 1 ? "pb-0" : ""
              }`}
              onClick={() => onItemClick(item)}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-5 w-3 h-3 rounded-full border-2 bg-white transform -translate-x-1/2 z-10 transition-all duration-200 ${
                  isSelected
                    ? "border-primary-500 shadow-lg scale-125"
                    : isDecision
                      ? "border-amber-400"
                      : "border-slate-300"
                }`}
              >
                {isDecision && (
                  <div className="absolute inset-1 bg-amber-400 rounded-full"></div>
                )}
              </div>

              {/* Content */}
              <div
                className={`ml-12 transition-all duration-200 ${
                  isSelected ? "transform scale-105" : ""
                }`}
              >
                <div
                  className={`p-3 rounded-lg border transition-all duration-200 ${
                    isSelected
                      ? "bg-primary-50 border-primary-200 shadow-md"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm"
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {isDecision ? (
                        <AlertTriangle className="h-4 w-4 text-amber-500" />
                      ) : (
                        item.icon
                      )}
                      <span
                        className={`text-xs font-medium ${
                          isDecision ? "text-amber-700" : "text-slate-600"
                        }`}
                      >
                        {isDecision ? "DECISION" : item.eventType.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatTime(item.timestamp)}
                    </div>
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-sm font-medium mb-1 ${
                      isSelected ? "text-primary-900" : "text-slate-900"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Date */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {formatDate(item.timestamp)}
                    </span>
                    {item.type === "event" && (
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          isSelected
                            ? "bg-primary-100 text-primary-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.count} message{item.count !== 1 ? "s" : ""}
                      </span>
                    )}
                    {item.type === "decision" && (
                      <span className="text-xs px-2 py-1 rounded-full bg-amber-100 text-amber-700">
                        {item.messages?.length || 0} message
                        {(item.messages?.length || 0) !== 1 ? "s" : ""}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {timelineItems.length === 0 && (
          <div className="text-center py-8">
            <Clock className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No timeline items to display</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper functions
function getDecisionTitle(decisionId, messages) {
  const decisionMessages = messages.filter(
    (msg) => msg.decisionId === decisionId,
  );
  const firstMessage = decisionMessages[0];

  if (!firstMessage) return `Decision ${decisionId}`;

  // Extract decision context from the first message
  const message = firstMessage.message.toLowerCase();

  if (message.includes("blood pressure") || message.includes("bp")) {
    return "Blood Pressure Management Plan";
  }
  if (message.includes("apob") || message.includes("cholesterol")) {
    return "Cholesterol Optimization Strategy";
  }
  if (message.includes("whoop") || message.includes("device")) {
    return "Wearable Device Setup";
  }
  if (message.includes("cgm") || message.includes("glucose")) {
    return "Continuous Glucose Monitoring";
  }
  if (message.includes("travel") || message.includes("protocol")) {
    return "Travel Protocol Development";
  }
  if (message.includes("exercise") || message.includes("workout")) {
    return "Exercise Program Adjustment";
  }
  if (message.includes("nutrition") || message.includes("diet")) {
    return "Nutrition Plan Modification";
  }
  if (message.includes("supplement")) {
    return "Supplement Protocol Update";
  }
  if (message.includes("sleep")) {
    return "Sleep Optimization Plan";
  }

  return `Health Decision ${decisionId.replace("decision_", "")}`;
}

function getEventIcon(eventType) {
  const iconMap = {
    Onboarding: <CheckCircle className="h-4 w-4 text-green-500" />,
    Travel: <Plane className="h-4 w-4 text-blue-500" />,
    "Exercise Update": <Dumbbell className="h-4 w-4 text-purple-500" />,
    Nutrition: <Apple className="h-4 w-4 text-green-500" />,
    "Medical Review": <Stethoscope className="h-4 w-4 text-red-500" />,
    "Member Query": <MessageCircle className="h-4 w-4 text-blue-500" />,
    "Health Monitoring": <Activity className="h-4 w-4 text-orange-500" />,
    "Data Review": <TrendingUp className="h-4 w-4 text-indigo-500" />,
    "Adherence Challenge": (
      <AlertTriangle className="h-4 w-4 text-yellow-500" />
    ),
    "Lab Results": <Stethoscope className="h-4 w-4 text-red-500" />,
  };

  return iconMap[eventType] || <Calendar className="h-4 w-4 text-slate-500" />;
}

export default TimelineView;
