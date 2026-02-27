import { Navigate, Route, Routes } from "react-router-dom"

import LoginPage from "./pages/LoginPage"
import SignupPage from "./pages/Signup"
import StudentDashboard from "./pages/StudentDashboard"

import TeacherLayout from "./pages/TeacherLayout"
import DashboardHome from "./pages/DashboardHome"
import StudentsPage from "./pages/StudentsPage"
import MarksEntry from "./pages/MarksEntry"
import Attendance from "./pages/Attendance"
import Reports from "./pages/Reports"

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      <Route path="/teacher" element={<TeacherLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="marks" element={<MarksEntry />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="reports" element={<Reports />} />
      </Route>

      <Route path="/student/:studentId" element={<StudentDashboard />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App