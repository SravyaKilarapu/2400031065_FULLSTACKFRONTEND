import { useState } from "react";
import { jsPDF } from "jspdf";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import "./StudentDashboard.css";

export default function StudentDashboard() {

  const [activeTab, setActiveTab] = useState("marks");
  const [showProfile, setShowProfile] = useState(false);

  const studentId = "2400031065";

  const handleLogout = () => {
    window.location.href = "/";
  };

  /* ================= MARKS DATA ================= */

  const semesterData = [
    { semester: "Sem 1", gpa: 7.2 },
    { semester: "Sem 2", gpa: 7.8 },
    { semester: "Sem 3", gpa: 8.1 },
    { semester: "Sem 4", gpa: 8.4 },
  ];

  const subjectData = [
    { subject: "Mathematics", marks: 78 },
    { subject: "Data Structures", marks: 65 },
    { subject: "DBMS", marks: 82 },
    { subject: "Operating Systems", marks: 74 },
    { subject: "English", marks: 90 },
  ];

  const COLORS = ["#6366f1", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6"];

  const overallCGPA =
    semesterData.reduce((sum, s) => sum + s.gpa, 0) /
    semesterData.length;

  const currentGPA = semesterData[semesterData.length - 1].gpa;

  /* ================= ATTENDANCE DATA ================= */

  const attendanceData = [
    { subject: "Mathematics", attendance: 85 },
    { subject: "Data Structures", attendance: 68 },
    { subject: "DBMS", attendance: 80 },
    { subject: "Operating Systems", attendance: 75 },
    { subject: "English", attendance: 92 },
  ];

  const monthlyAttendance = [
    { month: "Jan", attendance: 78 },
    { month: "Feb", attendance: 82 },
    { month: "Mar", attendance: 75 },
    { month: "Apr", attendance: 88 },
    { month: "May", attendance: 84 },
  ];

  const overallAttendance =
    attendanceData.reduce((sum, s) => sum + s.attendance, 0) /
    attendanceData.length;

  /* ================= RISK ================= */

  let riskLabel = "";
  let riskColor = "";

  if (overallAttendance >= 85) {
    riskLabel = "Low Risk (>85%)";
    riskColor = "#22c55e";
  } else if (overallAttendance >= 75) {
    riskLabel = "Medium Risk (75-85%)";
    riskColor = "#f59e0b";
  } else {
    riskLabel = "High Risk (<75%)";
    riskColor = "#ef4444";
  }

  /* ================= PDF REPORT ================= */

  const generateReport = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Student Performance Report", 20, 20);

    doc.setFontSize(12);
    doc.text(`Student ID: ${studentId}`, 20, 35);
    doc.text(`Overall CGPA: ${overallCGPA.toFixed(2)}`, 20, 45);
    doc.text(`Current GPA: ${currentGPA}`, 20, 55);
    doc.text(
      `Overall Attendance: ${overallAttendance.toFixed(0)}%`,
      20,
      65
    );
    doc.text(`Risk Level: ${riskLabel}`, 20, 75);

    doc.save("Student_Report.pdf");
  };

  return (
    <div className="student-layout">
      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>STUDENT PANEL</h2>
        <button onClick={() => setActiveTab("marks")}>Marks</button>
        <button onClick={() => setActiveTab("attendance")}>
          Attendance
        </button>
      </div>

      <div className="main-content">

        {/* HEADER */}
        
        <div className="header">

  <h2 className="welcome-text">
     Welcome {studentId}
  </h2>

  <div className="header-right">

    <button
      className="report-btn"
      onClick={generateReport}
    >
      Generate Report
    </button>

    

    <div className="profile-container">
      
      <div
      
  className="profile-btn"
  onClick={() => setShowProfile(!showProfile)}
>
  
</div>
      {showProfile && (
        <div className="logout-dropdown">
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>

  </div>

</div>

        {/* ================= MARKS ================= */}
        {activeTab === "marks" && (
          <>
            {/* SGPA CARDS */}
            <div className="marks-summary">
              <div className="summary-card blue">
                <h4>Overall CGPA</h4>
                <p>{overallCGPA.toFixed(2)}</p>
              </div>

              <div className="summary-card green">
                <h4>Current GPA</h4>
                <p>{currentGPA}</p>
              </div>

              <div className="summary-card purple">
                <h4>Total Subjects</h4>
                <p>{subjectData.length}</p>
              </div>

              <div className="summary-card red">
                <h4>Highest Marks</h4>
                <p>{Math.max(...subjectData.map(s => s.marks))}%</p>
              </div>
            </div>

            {/* SEMESTER TABLE */}
            <div className="card semester-card">
              <h3>Semester-wise Academic Progress</h3>
              <table>
                <thead>
                  <tr>
                    <th>Semester</th>
                    <th>GPA</th>
                  </tr>
                </thead>
                <tbody>
                  {semesterData.map((sem) => (
                    <tr key={sem.semester}>
                      <td>{sem.semester}</td>
                      <td>{sem.gpa}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* SUBJECT TABLE */}
            <div className="card subject-card">
              <h3>Subject-wise Marks</h3>
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectData.map((sub) => (
                    <tr key={sub.subject}>
                      <td>{sub.subject}</td>
                      <td>{sub.marks}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* BAR GRAPH */}
            <div className="card">
              <h3>Subject Performance</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={subjectData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="marks">
                    {subjectData.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* LINE GRAPH */}
            <div className="card">
              <h3>GPA Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={semesterData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="semester" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="gpa" stroke="#22c55e" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* ================= ATTENDANCE ================= */}
        {activeTab === "attendance" && (
          <>
            <div className="attendance-top">

  {/* LEFT - CIRCLE CARD */}
  <div className="attendance-card circle-card">
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={[
            { name: "Present", value: overallAttendance },
            { name: "Absent", value: 100 - overallAttendance },
          ]}
          dataKey="value"
          innerRadius={70}
          outerRadius={100}
        >
          <Cell fill="#22c55e" />
          <Cell fill="#e5e7eb" />
        </Pie>
      </PieChart>
    </ResponsiveContainer>

    <div className="attendance-percentage">
      {overallAttendance.toFixed(0)}%
    </div>
  </div>

  {/* MIDDLE - RISK CARD */}
  <div className="attendance-card risk-card">
    <h3>Dynamic Risk Analysis</h3>

    <div
      className="risk-badge"
      style={{ background: riskColor }}
    >
      {riskLabel}
    </div>

    <p className="risk-desc">
      Attendance performance category based on overall %
    </p>
  </div>

  {/* RIGHT - OVERALL DETAILS */}
  <div className="attendance-card details-card">
    <h3>Overall Attendance Details</h3>

    <div className="detail-row">
      <span>Total Working Days</span>
      <strong>120</strong>
    </div>

    <div className="detail-row">
      <span>Classes Attended</span>
      <strong>104</strong>
    </div>

    <div className="detail-row">
      <span>Absent</span>
      <strong>16 days</strong>
    </div>

    <div className="detail-row">
      <span>Last Month</span>
      <strong>91%</strong>
    </div>
  </div>

</div>

            {/* TABLE */}
            <div className="card">
              <h3>Subject-wise Attendance</h3>
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    <th>Attendance</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceData.map((sub) => (
                    <tr key={sub.subject}>
                      <td>{sub.subject}</td>
                     <td>
  <span
    className={
      sub.attendance >= 85
        ? "att-good"
        : sub.attendance >= 75
        ? "att-average"
        : "att-low"
    }
  >
    {sub.attendance}%
  </span>
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* BAR GRAPH */}
            <div className="card">
              <h3>Subject-wise Attendance Analysis</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="attendance" fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* LINE GRAPH */}
            <div className="card">
              <h3>Monthly Attendance Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyAttendance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="attendance" stroke="#f59e0b" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}