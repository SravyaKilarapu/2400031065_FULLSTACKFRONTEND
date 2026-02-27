import { useState } from "react"

interface Student {
  id: number
  name: string
  class: string
  percentage: number
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Aarav Sharma", class: "10A", percentage: 85 },
    { id: 2, name: "Diya Patel", class: "10A", percentage: 72 },
    { id: 3, name: "Karan Verma", class: "10B", percentage: 90 },
    { id: 4, name: "Sara Khan", class: "10B", percentage: 65 },
  ])

  const [search, setSearch] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName] = useState("")
  const [newClass, setNewClass] = useState("")
  const [newPercentage, setNewPercentage] = useState("")

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  const handleAddStudent = () => {
    if (!newName || !newClass || !newPercentage) return

    const newStudent: Student = {
      id: students.length + 1,
      name: newName,
      class: newClass,
      percentage: Number(newPercentage),
    }

    setStudents([...students, newStudent])
    setShowModal(false)
    setNewName("")
    setNewClass("")
    setNewPercentage("")
  }

  const getStatus = (percentage: number) => {
    if (percentage >= 85) return "Excellent"
    if (percentage >= 70) return "Good"
    return "At Risk"
  }

  const getStatusClass = (percentage: number) => {
    if (percentage >= 85) return "badge green"
    if (percentage >= 70) return "badge blue"
    return "badge red"
  }

  return (
    <div className="students-wrapper">
      

      <div className="card centered-card">
        <h2 className="section-title">Student Management</h2>

        <div className="student-controls">
          <input
            type="text"
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="add-btn" onClick={() => setShowModal(true)}>
            + Add Student
          </button>
        </div>

        <table className="table modern-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Class</th>
              <th>Performance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.class}</td>
                <td>{s.percentage}%</td>
                <td>
                  <span className={getStatusClass(s.percentage)}>
                    {getStatus(s.percentage)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Student</h3>

            <input
              type="text"
              placeholder="Student Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Class"
              value={newClass}
              onChange={(e) => setNewClass(e.target.value)}
            />

            <input
              type="number"
              placeholder="Performance %"
              value={newPercentage}
              onChange={(e) => setNewPercentage(e.target.value)}
            />

            <div className="modal-actions">
              <button className="cancel-btn" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleAddStudent}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}