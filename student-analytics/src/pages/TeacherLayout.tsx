import { Link, Outlet, useLocation, useNavigate } from "react-router-dom"
import { useState } from "react"
import "./AdminPanel.css"

export default function TeacherLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)

  const isActive = (path: string) =>
    location.pathname === path
      ? "sidebar-link active"
      : "sidebar-link"

  const handleLogout = () => {
    navigate("/") // redirect to login page
  }

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">Admin Panel</h2>

        <nav>
          <Link to="/teacher" className={isActive("/teacher")}>
            Dashboard
          </Link>
          <Link to="/teacher/students" className={isActive("/teacher/students")}>
            Students
          </Link>
          <Link to="/teacher/marks" className={isActive("/teacher/marks")}>
            Marks Entry
          </Link>
          <Link to="/teacher/attendance" className={isActive("/teacher/attendance")}>
            Attendance
          </Link>
          <Link to="/teacher/reports" className={isActive("/teacher/reports")}>
            Reports
          </Link>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {/* TOPBAR */}
        <div className="topbar">
          <h1 className="main-title">
            Student Performance Analytics
          </h1>

          <div className="admin-container">
            <button
              className="admin-btn"
              onClick={() => setShowMenu(!showMenu)}
            >
              Admin ▾
            </button>

            {showMenu && (
              <div className="admin-dropdown">
                <button onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        <Outlet />
      </main>
    </div>
  )
}