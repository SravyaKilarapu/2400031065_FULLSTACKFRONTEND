import { useState } from "react"

interface Entry {
  student: string
  subject: string
  exam: string
  marks: number
}

export default function MarksEntry() {
  const [student, setStudent] = useState("")
  const [subject, setSubject] = useState("")
  const [exam, setExam] = useState("")
  const [marks, setMarks] = useState("")
  const [entries, setEntries] = useState<Entry[]>([])

  const handleSave = () => {
    if (!student || !subject || !exam || !marks) return

    const newEntry: Entry = {
      student,
      subject,
      exam,
      marks: Number(marks),
    }

    setEntries([...entries, newEntry])
    setStudent("")
    setSubject("")
    setExam("")
    setMarks("")
  }

  const average =
    entries.length > 0
      ? (
          entries.reduce((acc, e) => acc + e.marks, 0) / entries.length
        ).toFixed(1)
      : 0

  const highest =
    entries.length > 0
      ? Math.max(...entries.map((e) => e.marks))
      : 0

  return (
    <div className="marks-wrapper">
      <div className="card full-card">
        <h2 className="section-title">Marks Entry</h2>

        {/* Summary Cards */}
        <div className="marks-summary">
          <div className="summary-box">
            <h3>{entries.length}</h3>
            <p>Total Entries</p>
          </div>
          <div className="summary-box">
            <h3>{average}</h3>
            <p>Average Marks</p>
          </div>
          <div className="summary-box">
            <h3>{highest}</h3>
            <p>Highest Score</p>
          </div>
        </div>

        {/* Form */}
        <div className="marks-form">
          <select value={student} onChange={(e) => setStudent(e.target.value)}>
            <option value="">Select Student</option>
            <option>Aarav Sharma</option>
            <option>Diya Patel</option>
            <option>Karan Verma</option>
            <option>Sara Khan</option>
          </select>

          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            <option value="">Select Subject</option>
            <option>Maths</option>
            <option>Science</option>
            <option>English</option>
          </select>

          <select value={exam} onChange={(e) => setExam(e.target.value)}>
            <option value="">Exam Type</option>
            <option>Unit Test</option>
            <option>Mid Exam</option>
            <option>Final Exam</option>
          </select>

          <input
            type="number"
            placeholder="Enter Marks"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
          />

          <button className="save-btn big-btn" onClick={handleSave}>
            Save Marks
          </button>
        </div>

        {/* Progress Preview */}
        {marks && (
          <div className="progress-section">
            <p>Performance Preview</p>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${marks}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Recent Entries */}
        {entries.length > 0 && (
          <div className="recent-table">
            <h3>Recent Entries</h3>
            <table className="table modern-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Subject</th>
                  <th>Exam</th>
                  <th>Marks</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((e, index) => (
                  <tr key={index}>
                    <td>{e.student}</td>
                    <td>{e.subject}</td>
                    <td>{e.exam}</td>
                    <td>{e.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}