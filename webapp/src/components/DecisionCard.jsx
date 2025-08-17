import React, { useMemo } from "react";
import {
  AlertTriangle,
  CheckCircle,
  Calendar,
  Users,
  MessageSquare,
  TrendingUp,
  X,
  ExternalLink,
} from "lucide-react";

const DecisionCard = ({ decision, messages }) => {
  // Analyze the decision based on related messages
  const decisionAnalysis = useMemo(() => {
    if (!decision || !messages || messages.length === 0) return null;

    const firstMessage = messages[0];
    const lastMessage = messages[messages.length - 1];

    // Extract decision details from message content
    const allText = messages
      .map((m) => m.message)
      .join(" ")
      .toLowerCase();

    // Determine decision type and details
    let decisionType = "Health Optimization";
    let reason = "Based on health assessment and data analysis";
    let supportingData = "Member consultation and team evaluation";
    let outcome = "Implementation planned";
    let priority = "medium";

    // Blood pressure related decisions
    if (allText.includes("blood pressure") || allText.includes("bp")) {
      decisionType = "Blood Pressure Management";
      reason =
        "Elevated blood pressure (145/92 mmHg) with family history of heart disease";
      supportingData =
        "Annual physical results and cardiovascular risk assessment";
      priority = "high";
    }

    // ApoB and cholesterol decisions
    else if (allText.includes("apob") || allText.includes("cholesterol")) {
      decisionType = "Cholesterol Optimization";
      reason =
        "Elevated ApoB levels (125 mg/dL) indicating cardiovascular risk";
      supportingData = "Advanced lipid panel and genetic risk factors";
      priority = "high";
    }

    // Wearable device setup
    else if (
      allText.includes("whoop") ||
      allText.includes("device") ||
      allText.includes("wearable")
    ) {
      decisionType = "Advanced Monitoring Setup";
      reason = "Need for continuous health data collection and HRV tracking";
      supportingData =
        "Baseline assessment showing need for detailed biometrics";
      priority = "medium";
    }

    // CGM implementation
    else if (allText.includes("cgm") || allText.includes("glucose")) {
      decisionType = "Metabolic Monitoring";
      reason = "Optimize glucose response and metabolic flexibility";
      supportingData =
        "Initial nutrition assessment and ApoB optimization goals";
      priority = "medium";
    }

    // Travel protocols
    else if (allText.includes("travel") || allText.includes("protocol")) {
      decisionType = "Travel Protocol Development";
      reason = "Frequent business travel impacting health protocols adherence";
      supportingData = "Travel schedule analysis and jet lag impact assessment";
      priority = "medium";
    }

    // Exercise program changes
    else if (
      allText.includes("exercise") ||
      allText.includes("workout") ||
      allText.includes("training")
    ) {
      decisionType = "Exercise Program Modification";
      reason =
        "Optimize training based on recovery data and fitness progression";
      supportingData = "Whoop recovery metrics and performance assessments";
      priority = "medium";
    }

    // Nutrition changes
    else if (
      allText.includes("nutrition") ||
      allText.includes("diet") ||
      allText.includes("meal")
    ) {
      decisionType = "Nutrition Protocol Update";
      reason = "Optimize nutrition for cardiovascular health and performance";
      supportingData = "Food logs, CGM data, and lipid panel results";
      priority = "medium";
    }

    // Supplement protocols
    else if (allText.includes("supplement") || allText.includes("vitamin")) {
      decisionType = "Supplement Protocol";
      reason = "Address nutritional gaps and support optimization goals";
      supportingData = "Micronutrient analysis and health objectives";
      priority = "low";
    }

    // Determine outcome based on message sentiment
    if (
      allText.includes("implement") ||
      allText.includes("start") ||
      allText.includes("begin")
    ) {
      outcome = "Protocol implemented successfully";
    } else if (
      allText.includes("adjust") ||
      allText.includes("modify") ||
      allText.includes("change")
    ) {
      outcome = "Adjustments made based on data";
    } else if (allText.includes("continue") || allText.includes("maintain")) {
      outcome = "Current approach maintained";
    }

    return {
      decisionType,
      reason,
      supportingData,
      outcome,
      priority,
      timestamp: firstMessage.timestamp,
      messageCount: messages.length,
      teamMembers: [...new Set(messages.map((m) => m.sender))],
      duration:
        new Date(lastMessage.timestamp) - new Date(firstMessage.timestamp),
    };
  }, [decision, messages]);

  if (!decisionAnalysis) return null;

  const formatDuration = (milliseconds) => {
    const hours = Math.floor(milliseconds / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} day${days !== 1 ? "s" : ""}`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? "s" : ""}`;
    } else {
      return "Same day";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "border-red-200 bg-red-50";
      case "medium":
        return "border-amber-200 bg-amber-50";
      case "low":
        return "border-green-200 bg-green-50";
      default:
        return "border-slate-200 bg-slate-50";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case "medium":
        return <TrendingUp className="h-5 w-5 text-amber-500" />;
      case "low":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-slate-500" />;
    }
  };

  return (
    <div
      className={`decision-card rounded-xl border-2 p-6 shadow-lg animate-slide-up ${getPriorityColor(decisionAnalysis.priority)}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          {getPriorityIcon(decisionAnalysis.priority)}
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {decisionAnalysis.decisionType}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Decision ID: {decision.id}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-sm text-slate-500">
          <Calendar className="h-4 w-4" />
          <span>
            {new Date(decisionAnalysis.timestamp).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>

      {/* Decision Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Reason */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
            Primary Reason
          </h3>
          <p className="text-slate-900 leading-relaxed">
            {decisionAnalysis.reason}
          </p>
        </div>

        {/* Supporting Data */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
            Supporting Data
          </h3>
          <p className="text-slate-900 leading-relaxed">
            {decisionAnalysis.supportingData}
          </p>
        </div>

        {/* Outcome */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
            Outcome
          </h3>
          <p className="text-slate-900 leading-relaxed">
            {decisionAnalysis.outcome}
          </p>
        </div>

        {/* Team Involvement */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
            Team Members Involved
          </h3>
          <div className="flex flex-wrap gap-2">
            {decisionAnalysis.teamMembers.map((member) => (
              <span
                key={member}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-700"
              >
                {member === "Rohan Patel" ? "👤" : "👩‍⚕️"} {member.split(" ")[0]}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-slate-600 mb-1">
            <MessageSquare className="h-4 w-4" />
            <span className="text-sm font-medium">Messages</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {decisionAnalysis.messageCount}
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-slate-600 mb-1">
            <Users className="h-4 w-4" />
            <span className="text-sm font-medium">Participants</span>
          </div>
          <div className="text-2xl font-bold text-slate-900">
            {decisionAnalysis.teamMembers.length}
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-slate-600 mb-1">
            <Calendar className="h-4 w-4" />
            <span className="text-sm font-medium">Duration</span>
          </div>
          <div className="text-lg font-bold text-slate-900">
            {formatDuration(decisionAnalysis.duration)}
          </div>
        </div>
      </div>

      {/* Priority Badge */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-slate-600">Priority:</span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
              decisionAnalysis.priority === "high"
                ? "bg-red-100 text-red-800"
                : decisionAnalysis.priority === "medium"
                  ? "bg-amber-100 text-amber-800"
                  : "bg-green-100 text-green-800"
            }`}
          >
            {decisionAnalysis.priority} Priority
          </span>
        </div>

        <div className="text-xs text-slate-500">
          Click messages below to see full conversation
        </div>
      </div>
    </div>
  );
};

export default DecisionCard;
