import { Link, useNavigate } from 'react-router-dom'
import { getClassSubjectAverages, getClassSummary, getStudentSummary } from '../analytics'
import { students } from '../data'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

export function TeacherDashboard() {
  const navigate = useNavigate()
  const classSummary = getClassSummary()
  const subjectAverages = getClassSubjectAverages()

  const handleOpenStudent = (studentId: string) => {
    navigate(`/student/${studentId}`)
  }

  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar">
        <div className="brand">
          <div className="brand__logo">
            <div className="brand__logo-dot" />
          </div>
          <div className="brand__text">
            <div className="brand__title">PulseBoard</div>
            <div className="brand__subtitle">Student performance studio</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section__label">Workspace</div>
          <ul className="nav-list">
            <li className="nav-item">
              <button type="button" className="nav-link nav-link--active">
                <span className="nav-link__dot" />
                Teacher dashboard
              </button>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-link">
                <span className="nav-link__dot" />
                Switch role
              </Link>
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section__label">Students (demo)</div>
          <ul className="nav-list">
            {students.map((s) => (
              <li key={s.id} className="nav-item">
                <button
                  type="button"
                  className="nav-link"
                  onClick={() => handleOpenStudent(s.id)}
                >
                  <span className="nav-link__dot" />
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-footer">
          <span>Demo dataset</span>
          <span className="tag">Front‑end only</span>
        </div>
      </aside>

      <main className="app-shell__main">
        <header className="topbar">
          <div className="topbar__title-group">
            <div className="topbar__title">Teacher view · Class overview</div>
            <div className="topbar__subtitle">
              Monitor cohort health, then jump into individual student reports.
            </div>
          </div>
          <div className="topbar__right">
            <div className="pill">
              <span className="pill__dot" />
              Live demo data
            </div>
            <div className="user-chip">
              <div className="user-chip__avatar">T</div>
              <div className="user-chip__meta">
                <div className="user-chip__name">Teacher</div>
                <div className="user-chip__role">Admin role</div>
              </div>
            </div>
          </div>
        </header>

        <div className="app-shell__scroll">
          <section className="page">
            <div className="page__grid page__grid--full">
              <div className="card">
                <div className="card__header">
                  <div>
                    <div className="card__title">Cohort health</div>
                    <div className="card__subtitle">
                      Summary across all demo students.
                    </div>
                  </div>
                  <div className="pill-filter-group">
                    <button type="button" className="pill-filter-option pill-filter-option--active">
                      This term
                    </button>
                    <button type="button" className="pill-filter-option">
                      Last 90 days
                    </button>
                  </div>
                </div>

                <div className="kpi-grid">
                  <div className="kpi">
                    <div className="kpi__label">Average across all subjects</div>
                    <div className="kpi__value">{classSummary.overallAverage.toFixed(1)}%</div>
                    <div className="kpi__trend text-soft">
                      {classSummary.totalStudents} students in this demo cohort
                    </div>
                  </div>
                  <div className="kpi">
                    <div className="kpi__label">At‑risk learners</div>
                    <div className="kpi__value">
                      {classSummary.atRiskCount}/{classSummary.totalStudents}
                    </div>
                    <div className="kpi__trend kpi__trend--down">
                      Flagged when overall &lt; 60% or subject &lt; 50%
                    </div>
                  </div>
                  <div className="kpi">
                    <div className="kpi__label">Improving trend</div>
                    <div className="kpi__value">{classSummary.improvingCount}</div>
                    <div className="kpi__trend kpi__trend--up">
                      Students whose recent scores are trending up
                    </div>
                  </div>
                </div>
              </div>

              <div className="card card--subtle">
                <div className="card__header">
                  <div>
                    <div className="card__title">Subject performance</div>
                    <div className="card__subtitle">
                      Compare subject averages to quickly spot weak areas.
                    </div>
                  </div>
                </div>
                <div className="chart-wrapper chart-wrapper--compact">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={subjectAverages}
                      margin={{ top: 8, left: 0, right: 0, bottom: 0 }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="rgba(148,163,184,0.35)"
                      />
                      <XAxis
                        dataKey="subject"
                        tick={{ fill: '#9ca3af', fontSize: 11 }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: '#9ca3af', fontSize: 11 }}
                        tickLine={false}
                        axisLine={false}
                        domain={[0, 100]}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(15,23,42,0.7)' }}
                        contentStyle={{
                          backgroundColor: '#020617',
                          borderRadius: 10,
                          border: '1px solid rgba(148,163,184,0.4)',
                          fontSize: 11,
                        }}
                        labelStyle={{ color: '#e5e7eb', marginBottom: 4 }}
                      />
                      <Bar
                        dataKey="average"
                        radius={[8, 8, 2, 2]}
                        fill="url(#subjectGradient)"
                      />
                      <defs>
                        <linearGradient id="subjectGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0.3} />
                        </linearGradient>
                      </defs>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>


            <section className="card card--subtle">
              <div className="card__header">
                <div>
                  <div className="card__title">Student detail</div>
                  <div className="card__subtitle">
                    Open any learner to see per‑subject trends and tailored recommendations.
                  </div>
                </div>
              </div>

              <div className="stack stack--row mb-2">
                <div className="text-soft text-small">
                  Select a student to open their individual report. Risk level is based on their overall average and
                  the lowest subject score.
                </div>
                <span className="chip-small">Click a row to open report</span>
              </div>

              <div className="card card--subtle">
                <table className="table">
                  <thead>
                    <tr>
                      <th align="left">Student</th>
                      <th align="left">Grade / Cohort</th>
                      <th align="center">Overall avg.</th>
                      <th align="center">Risk</th>
                      <th align="center">Trend</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s) => {
                      const summary = getStudentSummary(s.id)
                      if (!summary) return null

                      const riskChipClass =
                        summary.riskLevel === 'high'
                          ? 'chip chip--risk'
                          : summary.riskLevel === 'medium'
                            ? 'chip chip--warn'
                            : 'chip chip--ok'

                      const trendLabel =
                        summary.recentTrend === 'up'
                          ? 'Improving'
                          : summary.recentTrend === 'down'
                            ? 'Declining'
                            : 'Stable'

                      return (
                        <tr key={s.id} onClick={() => handleOpenStudent(s.id)} style={{ cursor: 'pointer' }}>
                          <td>{s.name}</td>
                          <td className="text-soft">
                            {s.gradeLevel} · {s.cohort}
                          </td>
                          <td align="center">{summary.overallAverage.toFixed(1)}%</td>
                          <td align="center">
                            <span className={riskChipClass}>{summary.riskLevel.toUpperCase()}</span>
                          </td>
                          <td align="center">
                            <span className="badge-inline text-xs">{trendLabel}</span>
                          </td>
                          <td align="right">
                            <button
                              type="button"
                              className="btn btn--ghost text-xs"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleOpenStudent(s.id)
                              }}
                            >
                              Open report
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        </div>
      </main>
    </div>
  )
}

