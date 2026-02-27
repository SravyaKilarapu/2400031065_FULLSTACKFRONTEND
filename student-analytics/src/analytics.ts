import { assessments, students } from './data'
import type { Assessment, ClassSummary, Student, StudentSummary, Subject } from './types'

function average(values: number[]): number {
  if (!values.length) return 0
  return values.reduce((sum, v) => sum + v, 0) / values.length
}

function percentage(score: number, max: number) {
  if (!max) return 0
  return (score / max) * 100
}

export function getStudentById(id: string): Student | undefined {
  return students.find((s) => s.id === id)
}

export function getAssessmentsForStudent(id: string): Assessment[] {
  return assessments.filter((a) => a.studentId === id).slice().sort((a, b) => a.date.localeCompare(b.date))
}

export function getOverallAverageForStudent(id: string): number {
  const items = getAssessmentsForStudent(id)
  if (!items.length) return 0
  return average(items.map((a) => percentage(a.score, a.maxScore)))
}

export function getSubjectAveragesForStudent(id: string): Record<Subject, number> {
  const result = {} as Record<Subject, number>
  const items = getAssessmentsForStudent(id)

  const bySubject: Record<string, Assessment[]> = {}
  for (const a of items) {
    bySubject[a.subject] ??= []
    bySubject[a.subject].push(a)
  }

  for (const [subject, list] of Object.entries(bySubject)) {
    const pct = average(list.map((a) => percentage(a.score, a.maxScore)))
    result[subject as Subject] = pct
  }

  return result
}

function detectTrend(values: number[]): 'up' | 'down' | 'flat' {
  if (values.length < 2) return 'flat'
  const recent = values.slice(-3)
  const first = recent[0]
  const last = recent[recent.length - 1]
  const delta = last - first
  if (Math.abs(delta) < 2) return 'flat'
  return delta > 0 ? 'up' : 'down'
}

export function getStudentSummary(id: string): StudentSummary | undefined {
  const student = getStudentById(id)
  if (!student) return undefined

  const items = getAssessmentsForStudent(id)
  const overallAverage = getOverallAverageForStudent(id)
  const subjectAverages = getSubjectAveragesForStudent(id)

  const chronScores = items.map((a) => percentage(a.score, a.maxScore))
  const recentTrend = detectTrend(chronScores)

  let riskLevel: StudentSummary['riskLevel'] = 'low'
  if (overallAverage < 60 || Object.values(subjectAverages).some((v) => v < 50)) {
    riskLevel = 'high'
  } else if (overallAverage < 70 || Object.values(subjectAverages).some((v) => v < 60)) {
    riskLevel = 'medium'
  }

  return {
    student,
    overallAverage,
    subjectAverages,
    recentTrend,
    riskLevel,
  }
}

export function getClassSummary(): ClassSummary {
  const summaries: StudentSummary[] = students
    .map((s) => getStudentSummary(s.id))
    .filter((s): s is StudentSummary => Boolean(s))

  const overallAverage = average(summaries.map((s) => s.overallAverage))
  const atRiskCount = summaries.filter((s) => s.riskLevel === 'high').length
  const improvingCount = summaries.filter((s) => s.recentTrend === 'up').length

  return {
    overallAverage,
    atRiskCount,
    improvingCount,
    totalStudents: summaries.length,
  }
}

export interface Recommendation {
  subject: Subject | 'Overall'
  type: 'gap' | 'strength' | 'trend'
  message: string
}

export function getRecommendationsForStudent(id: string): Recommendation[] {
  const summary = getStudentSummary(id)
  if (!summary) return []

  const recs: Recommendation[] = []
  const { overallAverage, subjectAverages, recentTrend } = summary

  const subjectsSorted = Object.entries(subjectAverages).sort((a, b) => a[1] - b[1])
  const weakest = subjectsSorted[0]
  const strongest = subjectsSorted[subjectsSorted.length - 1]

  if (overallAverage < 70) {
    recs.push({
      subject: 'Overall',
      type: 'gap',
      message:
        'Overall average is below 70%. Prioritize short, frequent practice sessions and re-teaching key concepts in low-performing subjects.',
    })
  } else {
    recs.push({
      subject: 'Overall',
      type: 'strength',
      message:
        'Overall performance is on track. Maintain current study routines and use strengths to support weaker subjects.',
    })
  }

  if (weakest && weakest[1] < 65) {
    recs.push({
      subject: weakest[0] as Subject,
      type: 'gap',
      message: `${weakest[0]} is the lowest-performing subject. Schedule a 1:1 feedback session and add one extra formative assessment over the next two weeks focused on core skills.`,
    })
  }

  if (strongest && strongest[1] > 80) {
    recs.push({
      subject: strongest[0] as Subject,
      type: 'strength',
      message: `${strongest[0]} is a clear strength. Offer enrichment tasks or peer-tutoring opportunities to keep the student challenged.`,
    })
  }

  if (recentTrend === 'down') {
    recs.push({
      subject: 'Overall',
      type: 'trend',
      message:
        'Recent scores are trending down. Investigate possible causes (attendance, workload, misconceptions) and agree on two concrete actions with the student.',
    })
  } else if (recentTrend === 'up') {
    recs.push({
      subject: 'Overall',
      type: 'trend',
      message: 'Scores are trending up. Reinforce effective strategies and capture what is working in a short reflection.',
    })
  }

  return recs
}

export function getClassSubjectAverages(): { subject: Subject; average: number }[] {
  const bySubject: Record<string, Assessment[]> = {}
  for (const a of assessments) {
    bySubject[a.subject] ??= []
    bySubject[a.subject].push(a)
  }

  return Object.entries(bySubject).map(([subject, list]) => ({
    subject: subject as Subject,
    average: average(list.map((a) => percentage(a.score, a.maxScore))),
  }))
}

