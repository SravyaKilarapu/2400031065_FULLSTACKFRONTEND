import type { Assessment, Student, Subject } from './types'

export const subjects: Subject[] = [
  'Mathematics',
  'Science',
  'English',
  'History',
  'Computer Science',
]

export const students: Student[] = [
  { id: 's1', name: 'Aarav Sharma', gradeLevel: 'Grade 10', cohort: '10-A' },
  { id: 's2', name: 'Diya Patel', gradeLevel: 'Grade 10', cohort: '10-A' },
  { id: 's3', name: 'Karan Verma', gradeLevel: 'Grade 10', cohort: '10-B' },
  { id: 's4', name: 'Sara Khan', gradeLevel: 'Grade 10', cohort: '10-B' },
]

const baseDate = new Date()

function daysAgo(n: number) {
  const d = new Date(baseDate)
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

export const assessments: Assessment[] = [
  // Aarav
  {
    id: 'a1',
    studentId: 's1',
    subject: 'Mathematics',
    type: 'Quiz',
    score: 62,
    maxScore: 100,
    date: daysAgo(35),
  },
  {
    id: 'a2',
    studentId: 's1',
    subject: 'Mathematics',
    type: 'Exam',
    score: 74,
    maxScore: 100,
    date: daysAgo(14),
  },
  {
    id: 'a3',
    studentId: 's1',
    subject: 'Science',
    type: 'Exam',
    score: 88,
    maxScore: 100,
    date: daysAgo(20),
  },
  {
    id: 'a4',
    studentId: 's1',
    subject: 'English',
    type: 'Project',
    score: 92,
    maxScore: 100,
    date: daysAgo(10),
  },

  // Diya
  {
    id: 'a5',
    studentId: 's2',
    subject: 'Mathematics',
    type: 'Exam',
    score: 54,
    maxScore: 100,
    date: daysAgo(18),
  },
  {
    id: 'a6',
    studentId: 's2',
    subject: 'Science',
    type: 'Quiz',
    score: 61,
    maxScore: 100,
    date: daysAgo(28),
  },
  {
    id: 'a7',
    studentId: 's2',
    subject: 'English',
    type: 'Homework',
    score: 76,
    maxScore: 100,
    date: daysAgo(6),
  },

  // Karan
  {
    id: 'a8',
    studentId: 's3',
    subject: 'Mathematics',
    type: 'Exam',
    score: 81,
    maxScore: 100,
    date: daysAgo(30),
  },
  {
    id: 'a9',
    studentId: 's3',
    subject: 'Science',
    type: 'Exam',
    score: 72,
    maxScore: 100,
    date: daysAgo(16),
  },
  {
    id: 'a10',
    studentId: 's3',
    subject: 'Computer Science',
    type: 'Project',
    score: 95,
    maxScore: 100,
    date: daysAgo(7),
  },

  // Sara
  {
    id: 'a11',
    studentId: 's4',
    subject: 'Mathematics',
    type: 'Quiz',
    score: 43,
    maxScore: 100,
    date: daysAgo(25),
  },
  {
    id: 'a12',
    studentId: 's4',
    subject: 'Mathematics',
    type: 'Exam',
    score: 51,
    maxScore: 100,
    date: daysAgo(5),
  },
  {
    id: 'a13',
    studentId: 's4',
    subject: 'History',
    type: 'Exam',
    score: 69,
    maxScore: 100,
    date: daysAgo(13),
  },
]

