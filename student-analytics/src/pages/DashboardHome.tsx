import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

export default function DashboardHome() {
  const subjectData = [
    { subject: "Math", average: 78 },
    { subject: "Science", average: 85 },
    { subject: "English", average: 74 },
    { subject: "Computer", average: 90 },
    { subject: "Social", average: 69 },
  ]

  const monthlyData = [
    { month: "Jan", performance: 70 },
    { month: "Feb", performance: 72 },
    { month: "Mar", performance: 75 },
    { month: "Apr", performance: 80 },
    { month: "May", performance: 83 },
    { month: "Jun", performance: 88 },
  ]

  return (
    <div>
      {/* KPI Section */}
      <div className="dashboard-grid">
        <div className="kpi-card blue">
          <h3>Total Students</h3>
          <h1>120</h1>
        </div>

        <div className="kpi-card green">
          <h3>Average Performance</h3>
          <h1>78%</h1>
        </div>

        <div className="kpi-card red">
          <h3>At Risk Students</h3>
          <h1>12</h1>
        </div>

        <div className="kpi-card purple">
          <h3>Top Performer</h3>
          <h1>92%</h1>
        </div>
      </div>

      {/* Charts Section */}
      <div className="chart-grid">
        <div className="card">
          <h2>Subject Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="average" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2>Monthly Performance Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="performance" stroke="#9333ea" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}