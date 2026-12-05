import React from 'react';
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import {
  Assessment,
  Course,
  PortalRoute,
  SemesterRecord,
  StudentAccount,
  StudyResource,
} from '../types/academic';
import {AcademicSummary} from '../utils/academicLogic';
import {ThemeMode} from '../utils/theme';
import {CoursePerformanceChart, GpaTrendChart} from './Charts';

interface DashboardViewProps {
  user: StudentAccount;
  summary: AcademicSummary;
  semesters: SemesterRecord[];
  courses: Course[];
  assessments: Assessment[];
  resources: StudyResource[];
  theme: ThemeMode;
  onNavigate: (route: PortalRoute) => void;
  onToggleAssessmentStatus: (id: string) => void;
}

/**
 * Post-login Dashboard Overview:
 * Displays student summary KPIs, two meaningful Chart.js visualizations,
 * upcoming assessment deadlines, and bookmarked study resources.
 */
export const DashboardView: React.FC<DashboardViewProps> = ({
  user,
  summary,
  semesters,
  courses,
  assessments,
  resources,
  theme,
  onNavigate,
  onToggleAssessmentStatus,
}) => {
  const upcomingAssessments = assessments
    .filter((a) => a.status === 'Pending')
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4);

  const featuredResources = resources
    .filter((r) => r.bookmarked)
    .slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Page Greeting & Academic Context */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <p className="text-xs font-mono text-indigo-700 dark:text-indigo-400 mb-1">
            {user.semester} <span aria-hidden="true">·</span> Good Academic Standing
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            Welcome back, {user.fullName.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {user.program}
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400 shrink-0">
          <span>
            ID{' '}
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              {user.studentId}
            </span>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Avg Score{' '}
            <span className="font-mono tabular-nums text-slate-900 dark:text-slate-100">
              {summary.averageCourseScore}%
            </span>
          </span>
        </div>
      </section>

      {/* 4-Column KPI Summary Strip */}
      <section
        aria-label="Academic key metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Cumulative CGPA
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            {summary.currentCgpa.toFixed(2)}
          </p>
          <p className="mt-1.5 text-xs text-emerald-700 dark:text-emerald-400">
            Latest Sem GPA {summary.latestGpa.toFixed(2)}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Credits Earned
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            {summary.totalCreditsEarned}
          </p>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
            Out of 120 program credits
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Active Courses
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            {summary.activeCourseCount}
          </p>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
            16 credit hours this semester
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Pending Assessments
          </p>
          <p className="mt-2 font-mono text-3xl font-semibold text-indigo-700 dark:text-indigo-400 tabular-nums">
            {summary.pendingAssessmentCount}
          </p>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
            {summary.submittedOrGradedCount} completed or graded
          </p>
        </div>
      </section>

      {/* Chart.js Data Visualization Grid */}
      <section aria-label="Academic charts" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                GPA &amp; CGPA Trajectory
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Semester-by-semester academic performance progression (Sem 1 – Sem 5)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>Inspect courses</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          <GpaTrendChart semesters={semesters} theme={theme} />
        </article>

        <article className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
              Current Semester Scores
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Ongoing coursework &amp; quiz attainment across enrolled subjects
            </p>
          </div>
          <CoursePerformanceChart courses={courses} theme={theme} />
        </article>
      </section>

      {/* Operational Lists: Upcoming Deadlines & Bookmarked Study Resources */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <article className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Upcoming Deadlines
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Prioritized pending coursework requiring submission
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('assessments')}
              className="text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>All assessments</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {upcomingAssessments.length === 0 ? (
            <div className="py-8 text-center border border-dashed border-slate-200 dark:border-slate-700 rounded-lg">
              <CheckCircle2
                className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mx-auto mb-2"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                All caught up
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                No pending assessments remain for this semester.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {upcomingAssessments.map((item) => (
                <li
                  key={item.id}
                  className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                      <span className="font-mono font-medium text-indigo-700 dark:text-indigo-400">
                        {item.courseCode}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.weightPct}% weight</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 font-mono tabular-nums">
                      <Clock
                        className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <span>Due {item.dueDate}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleAssessmentStatus(item.id)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F3F5F9] dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-800 dark:hover:text-indigo-300 border border-slate-200 dark:border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    Mark Submitted
                  </button>
                </li>
              ))}
            </ul>
          )}
        </article>

        <article className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Bookmarked Resources
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Quick access to pinned lecture notes &amp; guides
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('resources')}
              className="text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>Resource hub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {featuredResources.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
              Bookmark study guides in Study Resources to pin them here.
            </p>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {featuredResources.map((res) => (
                <li key={res.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                    <span>
                      <span className="font-mono text-indigo-700 dark:text-indigo-400">
                        {res.courseCode}
                      </span>{' '}
                      <span aria-hidden="true">·</span> {res.category}
                    </span>
                    <Bookmark
                      className="w-3.5 h-3.5 text-indigo-700 dark:text-indigo-400 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-snug">
                    {res.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {res.author} <span aria-hidden="true">·</span> {res.readingTime}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>
    </div>
  );
};
