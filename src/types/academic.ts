/**
 * Core domain models for the Scholaris Student Academic Portal.
 * Provides strong TypeScript interfaces for authentication, courses,
 * semester GPA history, assessments, and structured study resources.
 */

export type PortalRoute = 'dashboard' | 'courses' | 'assessments' | 'resources';

export type AuthMode = 'login' | 'register';

export interface StudentAccount {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  program: string;
  semester: string;
  password: string;
}

export interface SemesterRecord {
  semesterCode: string;
  semesterLabel: string;
  gpa: number;
  cgpa: number;
  creditsEarned: number;
}

export interface CourseModule {
  week: string;
  topic: string;
  completed: boolean;
}

export interface Course {
  code: string;
  title: string;
  credits: number;
  lecturer: string;
  lecturerEmail: string;
  schedule: string;
  room: string;
  semester: 'Current' | 'Previous';
  semesterLabel: string;
  attendancePct: number;
  currentScore: number;
  letterGrade: string;
  description: string;
  modules: CourseModule[];
}

export type AssessmentType = 'Assignment' | 'Quiz' | 'Lab' | 'Exam';
export type AssessmentStatus = 'Pending' | 'Submitted' | 'Graded';
export type AssessmentPriority = 'High' | 'Medium' | 'Low';

export interface Assessment {
  id: string;
  courseCode: string;
  title: string;
  type: AssessmentType;
  dueDate: string; // ISO YYYY-MM-DD
  weightPct: number;
  score: number | null;
  maxScore: number;
  status: AssessmentStatus;
  priority: AssessmentPriority;
}

export type ResourceCategory =
  | 'Lecture Notes'
  | 'Lab Sheet'
  | 'Past Paper'
  | 'Reference';

export interface StudyResource {
  id: string;
  title: string;
  courseCode: string;
  category: ResourceCategory;
  author: string;
  updatedAt: string; // ISO YYYY-MM-DD
  readingTime: string;
  summary: string;
  keyTopics: string[];
  bookmarked: boolean;
}
