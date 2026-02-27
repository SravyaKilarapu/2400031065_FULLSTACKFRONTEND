export type Subject =
  | 'Mathematics'
  | 'Science'
  | 'English'
  | 'History'
  | 'Computer Science'

export type AssessmentType = 'Quiz' | 'Exam' | 'Homework' | 'Project'

export interface Student {
  id: string
  name: string
  gradeLevel: string
  cohort: string
}

export interface Assessment {
  id: string
  studentId: string
  subject: Subject
  type: AssessmentType
  score: number
  maxScore: number
  date: string // ISO string
}

export interface StudentSummary {
  student: Student
  overallAverage: number
  subjectAverages: Record<Subject, number>
  recentTrend: 'up' | 'down' | 'flat'
  riskLevel: 'low' | 'medium' | 'high'
}

export interface ClassSummary {
  overallAverage: number
  atRiskCount: number
  totalStudents: number
  improvingCount: number
}

