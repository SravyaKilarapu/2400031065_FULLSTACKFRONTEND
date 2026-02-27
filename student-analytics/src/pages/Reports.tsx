import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import { jsPDF } from "jspdf"
import { useState } from "react"

const performanceTrend = [
  { month: "Jan", avg: 72 },
  { month: "Feb", avg: 75 },
  { month: "Mar", avg: 78 },
  { month: "Apr", avg: 82 },
  { month: "May", avg: 85 },
]

const classDistribution = [
  { name: "Excellent", value: 40 },
  { name: "Good", value: 35 },
  { name: "At Risk", value: 25 },
]

const COLORS = ["#22c55e", "#3b82f6", "#ef4444"]

const studentsMarks = [
  {
    name: "Aarav Sharma",
    class: "10A",
    subjects: [
      { subject: "Math", marks: 88 },
      { subject: "Science", marks: 85 },
      { subject: "English", marks: 82 },
    ],
  },
  {
    name: "Diya Patel",
    class: "10A",
    subjects: [
      { subject: "Math", marks: 70 },
      { subject: "Science", marks: 75 },
      { subject: "English", marks: 72 },
    ],
  },
  {
    name: "Karan Verma",
    class: "10B",
    subjects: [
      { subject: "Math", marks: 92 },
      { subject: "Science", marks: 90 },
      { subject: "English", marks: 89 },
    ],
  },
]

export default function Reports() {
  const [selectedStudent, setSelectedStudent] = useState(studentsMarks[0])

  const generatePDF = () => {
    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.text("Student Marks Report", 20, 20)

    doc.setFontSize(12)
    doc.text(`Name: ${selectedStudent.name}`, 20, 35)
    doc.text(`Class: ${selectedStudent.class}`, 20, 45)

    let y = 60

    selectedStudent.subjects.forEach((sub) => {
      doc.text(`${sub.subject}: ${sub.marks}`, 20, y)
      y += 10
    })

    doc.save(`${selectedStudent.name}_Report.pdf`)
  }

  return (
    <div className="reports-wrapper">
      <div className="card full-card">
        <h2 className="section-title">Reports & Analytics</h2>

        {/* Student Selector + Button */}
        <div className="report-actions">
          <select
            value={selectedStudent.name}
            onChange={(e) => {
              const found = studentsMarks.find(
                (s) => s.name === e.target.value
              )
              if (found) setSelectedStudent(found)
            }}
          >
            {studentsMarks.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>

          <button onClick={generatePDF} className="generate-btn">
            Generate Report
          </button>
        </div>

        {/* Charts */}
        <div className="reports-charts">

          <div className="chart-box">
            <h3>Class Performance Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="#2563eb"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-box">
            <h3>Performance Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={classDistribution}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {classDistribution.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>
      </div>
    </div>
  )
}