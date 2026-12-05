import {
  Assessment,
  AssessmentPriority,
  AssessmentStatus,
  Course,
  ResourceCategory,
  SemesterRecord,
  StudentAccount,
  StudyResource,
} from '../types/academic';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface AcademicSummary {
  currentCgpa: number;
  latestGpa: number;
  totalCreditsEarned: number;
  activeCourseCount: number;
  pendingAssessmentCount: number;
  submittedOrGradedCount: number;
  averageCourseScore: number;
}

/**
 * Validates login form credentials before checking against account records.
 */
export function validateLoginInput(
  identifier: string,
  password: string
): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmedId = identifier.trim();

  if (!trimmedId) {
    errors.identifier = 'Please enter your Student ID or university email.';
  }
  if (!password) {
    errors.password = 'Please enter your password.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validates registration form fields for creating a new local student account.
 */
export function validateRegisterInput(input: {
  fullName: string;
  studentId: string;
  email: string;
  program: string;
  password: string;
  confirmPassword: string;
}, existingAccounts: StudentAccount[]): ValidationResult {
  const errors: Record<string, string> = {};
  const fullName = input.fullName.trim();
  const studentId = input.studentId.trim();
  const email = input.email.trim().toLowerCase();
  const program = input.program.trim();

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!studentId || !/^[A-Za-z0-9]{6,15}$/.test(studentId)) {
    errors.studentId = 'Student ID must be 6–15 alphanumeric characters (e.g., 2024100881).';
  } else if (
    existingAccounts.some(
      (acc) => acc.studentId.toLowerCase() === studentId.toLowerCase()
    )
  ) {
    errors.studentId = 'An account with this Student ID already exists.';
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  } else if (
    existingAccounts.some((acc) => acc.email.toLowerCase() === email)
  ) {
    errors.email = 'An account with this email address already exists.';
  }

  if (!program) {
    errors.program = 'Please enter your academic program.';
  }

  if (!input.password || input.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (input.confirmPassword !== input.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Authenticates a student by Student ID or email against simulated accounts.
 */
export function authenticateUser(
  identifier: string,
  password: string,
  accounts: StudentAccount[]
): {user: StudentAccount | null; error: string | null} {
  const normalized = identifier.trim().toLowerCase();
  const matched = accounts.find(
    (acc) =>
      acc.studentId.toLowerCase() === normalized ||
      acc.email.toLowerCase() === normalized
  );

  if (!matched || matched.password !== password) {
    return {
      user: null,
      error:
        'Invalid Student ID/email or password. Check your credentials or use the demo account below.',
    };
  }

  return {user: matched, error: null};
}

/**
 * Computes real-time dashboard KPI summary metrics from academic records.
 */
export function computeAcademicSummary(
  semesters: SemesterRecord[],
  courses: Course[],
  assessments: Assessment[]
): AcademicSummary {
  const latestSemester = semesters[semesters.length - 1];
  const currentCourses = courses.filter((c) => c.semester === 'Current');
  const totalCreditsEarned = semesters.reduce(
    (sum, s) => sum + s.creditsEarned,
    0
  );

  const pendingAssessmentCount = assessments.filter(
    (a) => a.status === 'Pending'
  ).length;
  const submittedOrGradedCount = assessments.length - pendingAssessmentCount;

  const averageCourseScore =
    currentCourses.length > 0
      ? Math.round(
          currentCourses.reduce((sum, c) => sum + c.currentScore, 0) /
            currentCourses.length
        )
      : 0;

  return {
    currentCgpa: latestSemester ? latestSemester.cgpa : 0,
    latestGpa: latestSemester ? latestSemester.gpa : 0,
    totalCreditsEarned,
    activeCourseCount: currentCourses.length,
    pendingAssessmentCount,
    submittedOrGradedCount,
    averageCourseScore,
  };
}

/**
 * Filters courses by search text and semester segment.
 */
export function filterCourses(
  courses: Course[],
  options: {query: string; semester: 'All' | 'Current' | 'Previous'}
): Course[] {
  const q = options.query.trim().toLowerCase();
  return courses.filter((course) => {
    const matchesSemester =
      options.semester === 'All' || course.semester === options.semester;
    if (!matchesSemester) return false;
    if (!q) return true;
    return (
      course.code.toLowerCase().includes(q) ||
      course.title.toLowerCase().includes(q) ||
      course.lecturer.toLowerCase().includes(q)
    );
  });
}

const PRIORITY_WEIGHT: Record<AssessmentPriority, number> = {
  High: 3,
  Medium: 2,
  Low: 1,
};

/**
 * Filters and sorts assessments by status, search query, and sort field.
 */
export function filterAndSortAssessments(
  assessments: Assessment[],
  options: {
    query: string;
    status: 'All' | AssessmentStatus;
    sortBy: 'dueDate' | 'weightPct' | 'priority';
  }
): Assessment[] {
  const q = options.query.trim().toLowerCase();

  const filtered = assessments.filter((item) => {
    const matchesStatus =
      options.status === 'All' || item.status === options.status;
    if (!matchesStatus) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.courseCode.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q)
    );
  });

  return [...filtered].sort((a, b) => {
    if (options.sortBy === 'weightPct') {
      return b.weightPct - a.weightPct;
    }
    if (options.sortBy === 'priority') {
      return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
    }
    // Default: chronological due date ascending
    return a.dueDate.localeCompare(b.dueDate);
  });
}

/**
 * Filters study resources by search query, category, course code, and bookmark toggle.
 */
export function filterResources(
  resources: StudyResource[],
  options: {
    query: string;
    category: 'All' | ResourceCategory;
    courseCode: string;
    bookmarkedOnly: boolean;
  }
): StudyResource[] {
  const q = options.query.trim().toLowerCase();

  return resources.filter((res) => {
    if (options.category !== 'All' && res.category !== options.category) {
      return false;
    }
    if (
      options.courseCode !== 'All' &&
      res.courseCode !== options.courseCode
    ) {
      return false;
    }
    if (options.bookmarkedOnly && !res.bookmarked) {
      return false;
    }
    if (!q) return true;
    return (
      res.title.toLowerCase().includes(q) ||
      res.courseCode.toLowerCase().includes(q) ||
      res.summary.toLowerCase().includes(q) ||
      res.keyTopics.some((t) => t.toLowerCase().includes(q))
    );
  });
}
