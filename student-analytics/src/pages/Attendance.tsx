import { useState } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts"

const attendanceData = [
  {
    name: "Aarav Sharma",
    percentage: 92,
    monthly: [
      { month: "Jan", attendance: 90 },
      { month: "Feb", attendance: 95 },
      { month: "Mar", attendance: 91 },
      { month: "Apr", attendance: 92 },
    ],
  },
  {
    name: "Diya Patel",
    percentage: 88,
    monthly: [
      { month: "Jan", attendance: 85 },
      { month: "Feb", attendance: 89 },
      { month: "Mar", attendance: 87 },
      { month: "Apr", attendance: 90 },
    ],
  },
  {
    name: "Karan Verma",
    percentage: 95,
    monthly: [
      { month: "Jan", attendance: 93 },
      { month: "Feb", attendance: 96 },
      { month: "Mar", attendance: 94 },
      { month: "Apr", attendance: 97 },
    ],
  },
  {
    name: "Sara Khan",
    percentage: 76,
    monthly: [
      { month: "Jan", attendance: 70 },
      { month: "Feb", attendance: 75 },
      { month: "Mar", attendance: 78 },
      { month: "Apr", attendance: 80 },
    ],
  },
]

export default function Attendance() {
  const [selected, setSelected] = useState(attendanceData[0])

  const totalDays = 120
  const daysPresent = Math.round((selected.percentage / 100) * totalDays)
  const daysAbsent = totalDays - daysPresent

  return (
    <div className="attendance-wrapper">
      <div className="card full-card">
        <h2 className="section-title">Attendance Analytics</h2>

        {/* Student Selector */}
        <div className="attendance-search">
          <select
            value={selected.name}
            onChange={(e) => {
  const found = attendanceData.find(
    (s) => s.name === e.target.value
  )
  if (found) {
    setSelected(found)
  }
}}
          >
            {attendanceData.map((s) => (
              <option key={s.name}>{s.name}</option>
            ))}
          </select>
        </div>

        {/* Top Section */}
        <div className="attendance-top-section">

          {/* LEFT - Circle */}
          <div
            className="circle"
            style={{
              background: `conic-gradient(
                #2563eb 0% ${selected.percentage}%,
                #e5e7eb ${selected.percentage}% 100%
              )`,
            }}
          >
            <div className="circle-inner">
              <h2>{selected.percentage}%</h2>
              <p>Overall Attendance</p>
            </div>
          </div>

          {/* RIGHT - Stats */}
          <div className="attendance-details">
            <div className="detail-box">
              <h3>{totalDays}</h3>
              <p>Total Working Days</p>
            </div>

            <div className="detail-box green-box">
              <h3>{daysPresent}</h3>
              <p>Days Present</p>
            </div>

            <div className="detail-box red-box">
              <h3>{daysAbsent}</h3>
              <p>Days Absent</p>
            </div>

            <div className="detail-box status-box">
              <h3>
                {selected.percentage >= 85
                  ? "Excellent"
                  : selected.percentage >= 75
                  ? "Good"
                  : "Needs Improvement"}
              </h3>
              <p>Status</p>
            </div>
          </div>

        </div>

        {/* Monthly Graph */}
        <div className="attendance-chart">
          <h3>Monthly Attendance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={selected.monthly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar
                dataKey="attendance"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  )
}