import React, { useEffect, useRef } from "react";
import {
  User,
  Stethoscope,
  Brain,
  Apple,
  Dumbbell,
  Users,
  Shield,
} from "lucide-react";

const ConversationView = ({ messages, highlightDecisionId }) => {
  const messagesEndRef = useRef(null);
  const highlightedRefs = useRef([]);

  // Scroll to highlighted messages when decision is selected
  useEffect(() => {
    if (highlightDecisionId && highlightedRefs.current[0]) {
      highlightedRefs.current[0].scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    } else if (!highlightDecisionId) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [highlightDecisionId]);

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();

    if (isToday) {
      return date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
    }
  };

  const getSenderIcon = (sender) => {
    if (sender === "Rohan Patel") {
      return <User className="h-4 w-4 text-blue-600" />;
    }

    const iconMap = {
      "Dr. Warren": <Stethoscope className="h-4 w-4 text-red-500" />,
      Advik: <Brain className="h-4 w-4 text-purple-500" />,
      Carla: <Apple className="h-4 w-4 text-green-500" />,
      Rachel: <Dumbbell className="h-4 w-4 text-orange-500" />,
      Ruby: <Shield className="h-4 w-4 text-blue-500" />,
      Neel: <Users className="h-4 w-4 text-indigo-500" />,
    };

    const senderFirstName = sender.split(" ")[0];
    return (
      iconMap[senderFirstName] || <Users className="h-4 w-4 text-slate-500" />
    );
  };

  const getSenderColor = (sender) => {
    if (sender === "Rohan Patel") return "bg-blue-500 text-white";

    const colorMap = {
      "Dr. Warren": "bg-red-50 text-red-900 border-red-200",
      Advik: "bg-purple-50 text-purple-900 border-purple-200",
      Carla: "bg-green-50 text-green-900 border-green-200",
      Rachel: "bg-orange-50 text-orange-900 border-orange-200",
      Ruby: "bg-blue-50 text-blue-900 border-blue-200",
      Neel: "bg-indigo-50 text-indigo-900 border-indigo-200",
    };

    const senderFirstName = sender.split(" ")[0];
    return (
      colorMap[senderFirstName] || "bg-slate-50 text-slate-900 border-slate-200"
    );
  };

  const isHighlighted = (message) => {
    return highlightDecisionId && message.decisionId === highlightDecisionId;
  };

  const groupMessagesByDate = (messages) => {
    const groups = {};
    messages.forEach((message) => {
      const date = new Date(message.timestamp).toDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(message);
    });
    return groups;
  };

  const messageGroups = groupMessagesByDate(messages);

  return (
    <div className="conversation-container">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-slate-200 p-4 z-10">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Conversation History
          </h2>
          <div className="text-sm text-slate-600">
            {messages.length} message{messages.length !== 1 ? "s" : ""}
            {highlightDecisionId && (
              <span className="ml-2 px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                Decision Highlighted
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="conversation-messages h-[calc(100vh-20rem)] overflow-y-auto scrollbar-thin p-4 space-y-6">
        {Object.entries(messageGroups).map(([date, messages]) => (
          <div key={date} className="space-y-4">
            {/* Date Header */}
            <div className="text-center">
              <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
                {new Date(date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            {/* Messages for this date */}
            <div className="space-y-3">
              {messages.map((message, index) => {
                const isUser = message.sender === "Rohan Patel";
                const highlighted = isHighlighted(message);

                return (
                  <div
                    key={message.messageId}
                    ref={
                      highlighted
                        ? (el) => (highlightedRefs.current[index] = el)
                        : null
                    }
                    className={`flex ${isUser ? "justify-end" : "justify-start"} group`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md xl:max-w-lg ${isUser ? "order-2" : "order-1"}`}
                    >
                      {/* Message bubble */}
                      <div
                        className={`message-bubble ${isUser ? "user" : "team"} ${
                          highlighted
                            ? "highlighted ring-4 ring-yellow-300 ring-opacity-50"
                            : ""
                        } ${
                          !isUser
                            ? getSenderColor(message.sender) + " border"
                            : ""
                        } transition-all duration-300`}
                      >
                        {/* Sender info for team messages */}
                        {!isUser && (
                          <div className="flex items-center space-x-2 mb-2 pb-2 border-b border-opacity-20 border-current">
                            {getSenderIcon(message.sender)}
                            <span className="text-xs font-semibold opacity-80">
                              {message.sender}
                            </span>
                            <span className="text-xs opacity-60">
                              {message.senderRole}
                            </span>
                          </div>
                        )}

                        {/* Message content */}
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">
                          {message.message}
                        </p>

                        {/* Event type badge */}
                        {message.eventType && (
                          <div className="mt-2 pt-2 border-t border-opacity-20 border-current">
                            <span className="text-xs px-2 py-1 rounded-full opacity-75 bg-black bg-opacity-10">
                              {message.eventType}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Timestamp */}
                      <div
                        className={`text-xs text-slate-500 mt-1 ${
                          isUser ? "text-right" : "text-left"
                        } opacity-0 group-hover:opacity-100 transition-opacity`}
                      >
                        {formatTimestamp(message.timestamp)}
                      </div>
                    </div>

                    {/* Avatar placeholder */}
                    <div
                      className={`flex-shrink-0 w-8 h-8 rounded-full ${
                        isUser
                          ? "order-1 mr-3 bg-blue-500"
                          : "order-2 ml-3 bg-slate-300"
                      } flex items-center justify-center text-xs font-semibold text-white ${
                        isUser ? "ml-3" : "mr-3"
                      }`}
                    >
                      {isUser ? (
                        <User className="h-4 w-4" />
                      ) : (
                        getSenderIcon(message.sender)
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {messages.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">
              No messages to display
            </h3>
            <p className="text-slate-600">
              Select an item from the timeline to view related conversations.
            </p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ConversationView;
