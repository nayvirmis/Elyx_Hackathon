import React, { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Heart,
  Activity,
  Moon,
  Zap,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

const MetricsDashboard = ({ messages }) => {
  // Generate health metrics data based on the narrative progression
  const healthMetrics = useMemo(() => {
    // Simulate health improvement over 8 months based on narrative
    const months = [
      "Nov 2025",
      "Dec 2025",
      "Jan 2026",
      "Feb 2026",
      "Mar 2026",
      "Apr 2026",
      "May 2026",
      "Jun 2026",
    ];

    return months.map((month, index) => {
      // Progressive improvement based on narrative timeline
      const progress = index / 7; // 0 to 1 over 8 months

      return {
        month,
        systolic: Math.round(145 - progress * 25), // 145 → 120
        diastolic: Math.round(92 - progress * 17), // 92 → 75
        apoB: Math.round(125 - progress * 33), // 125 → 92
        hrv: Math.round(42 + progress * 16), // 42 → 58
        sleepScore: Math.round(6.2 + progress * 2.5), // 6.2 → 8.7
        vo2Max: Math.round(38 + progress * 6), // 38 → 44
        bodyFat: Math.round(18 - progress * 4), // 18 → 14
        energy: Math.round(6 + progress * 3.5), // 6 → 9.5
        stress: Math.round(8 - progress * 5), // 8 → 3
        recovery: Math.round(45 + progress * 30), // 45 → 75
      };
    });
  }, []);

  // Event distribution for activity chart
  const eventDistribution = useMemo(() => {
    const eventCounts = {};
    messages.forEach((msg) => {
      eventCounts[msg.eventType] = (eventCounts[msg.eventType] || 0) + 1;
    });

    return Object.entries(eventCounts)
      .map(([event, count]) => ({ event, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8); // Top 8 event types
  }, [messages]);

  // Travel impact simulation
  const travelData = useMemo(() => {
    return [
      { trip: "London #1", hrv: 38, recovery: 60, jetLag: 8 },
      { trip: "Jakarta", hrv: 35, recovery: 55, jetLag: 9 },
      { trip: "Seoul #1", hrv: 40, recovery: 65, jetLag: 6 },
      { trip: "London #2", hrv: 45, recovery: 70, jetLag: 5 },
      { trip: "Mumbai", hrv: 42, recovery: 68, jetLag: 7 },
      { trip: "San Francisco", hrv: 48, recovery: 75, jetLag: 4 },
      { trip: "Asia Tour", hrv: 50, recovery: 78, jetLag: 3 },
      { trip: "London #3", hrv: 52, recovery: 80, jetLag: 2 },
    ];
  }, []);

  // Pie chart colors
  const COLORS = [
    "#0ea5e9",
    "#10b981",
    "#f59e0b",
    "#ef4444",
    "#8b5cf6",
    "#06b6d4",
    "#84cc16",
    "#f97316",
  ];

  const currentMetrics = healthMetrics[healthMetrics.length - 1];
  const initialMetrics = healthMetrics[0];

  const MetricCard = ({
    title,
    current,
    initial,
    unit,
    icon: Icon,
    trend,
    color = "blue",
  }) => {
    const improvement = trend === "up" ? current > initial : current < initial;
    const change = Math.abs(current - initial);
    const changePercent = Math.round((change / initial) * 100);

    return (
      <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-lg bg-${color}-100`}>
            <Icon className={`h-6 w-6 text-${color}-600`} />
          </div>
          {improvement ? (
            <CheckCircle className="h-5 w-5 text-green-500" />
          ) : (
            <AlertCircle className="h-5 w-5 text-amber-500" />
          )}
        </div>
        <h3 className="text-sm font-medium text-slate-600 mb-1">{title}</h3>
        <div className="flex items-baseline space-x-2">
          <span className="text-2xl font-bold text-slate-900">
            {current}
            {unit}
          </span>
          <span
            className={`text-sm font-medium flex items-center ${
              improvement ? "text-green-600" : "text-amber-600"
            }`}
          >
            {improvement ? (
              <TrendingUp className="h-4 w-4 mr-1" />
            ) : (
              <TrendingDown className="h-4 w-4 mr-1" />
            )}
            {changePercent}%
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          From {initial}
          {unit} to {current}
          {unit}
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Blood Pressure (Systolic)"
          current={currentMetrics.systolic}
          initial={initialMetrics.systolic}
          unit=" mmHg"
          icon={Heart}
          trend="down"
          color="red"
        />
        <MetricCard
          title="ApoB Level"
          current={currentMetrics.apoB}
          initial={initialMetrics.apoB}
          unit=" mg/dL"
          icon={Activity}
          trend="down"
          color="purple"
        />
        <MetricCard
          title="HRV"
          current={currentMetrics.hrv}
          initial={initialMetrics.hrv}
          unit="ms"
          icon={Zap}
          trend="up"
          color="green"
        />
        <MetricCard
          title="Sleep Score"
          current={currentMetrics.sleepScore}
          initial={initialMetrics.sleepScore}
          unit="/10"
          icon={Moon}
          trend="up"
          color="indigo"
        />
      </div>

      {/* Health Progression Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Blood Pressure Trend */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Blood Pressure Progression
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={healthMetrics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="systolic"
                stroke="#ef4444"
                strokeWidth={3}
                name="Systolic"
              />
              <Line
                type="monotone"
                dataKey="diastolic"
                stroke="#f97316"
                strokeWidth={3}
                name="Diastolic"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* ApoB and HRV Trend */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Cardiovascular Health
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={healthMetrics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="apoB"
                stroke="#8b5cf6"
                strokeWidth={3}
                name="ApoB (mg/dL)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="hrv"
                stroke="#10b981"
                strokeWidth={3}
                name="HRV (ms)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sleep and Recovery */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Sleep & Recovery Metrics
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={healthMetrics}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="sleepScore"
                stackId="1"
                stroke="#4f46e5"
                fill="#4f46e5"
                fillOpacity={0.6}
                name="Sleep Score"
              />
              <Area
                type="monotone"
                dataKey="recovery"
                stackId="2"
                stroke="#06b6d4"
                fill="#06b6d4"
                fillOpacity={0.6}
                name="Recovery %"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Travel Impact */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Travel Impact Analysis
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={travelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="trip" tick={{ fontSize: 10 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="hrv" fill="#10b981" name="HRV" />
              <Bar dataKey="jetLag" fill="#ef4444" name="Jet Lag Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Event Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Communication Activity
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={eventDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="event"
                tick={{ fontSize: 10 }}
                angle={-45}
                textAnchor="end"
              />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Event Type Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={eventDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
                label={({ event, percent }) =>
                  `${event} ${(percent * 100).toFixed(0)}%`
                }
              >
                {eventDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-6 border border-primary-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">
          8-Month Journey Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-1">40%</div>
            <div className="text-sm text-slate-600">
              Heart Disease Risk Reduction
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">85%</div>
            <div className="text-sm text-slate-600">Final Adherence Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">16%</div>
            <div className="text-sm text-slate-600">VO2 Max Improvement</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-1">
              Top 2%
            </div>
            <div className="text-sm text-slate-600">Cognitive Performance</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsDashboard;
