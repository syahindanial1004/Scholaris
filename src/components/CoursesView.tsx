import React, {useMemo, useState} from 'react';
import {
  CheckCircle2,
  Circle,
  LayoutGrid,
  List,
  Search,
  X,
} from 'lucide-react';
import {Assessment, Course} from '../types/academic';
import {filterCourses} from '../utils/academicLogic';

interface CoursesViewProps {
  courses: Course[];
  assessments: Assessment[];
}

/**
 * Data View 1: Courses & Grades
 * Supports live search, semester filtering, Table/Grid layout toggling,
 * and an interactive Course Syllabus & Assessment Breakdown drawer.
 */
export const CoursesView: React.FC<CoursesViewProps> = ({
  courses,
  assessments,
}) => {
  const [query, setQuery] = useState('');
  const [semester, setSemester] = useState<'Current' | 'Previous' | 'All'>('Current');
  const [layout, setLayout] = useState<'table' | 'grid'>('table');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const filtered = useMemo(
    () => filterCourses(courses, {query, semester}),
    [courses, query, semester]
  );

  const totalCreditsShown = useMemo(
    () => filtered.reduce((sum, c) => sum + c.credits, 0),
    [filtered]
  );

  const courseAssessments = useMemo(() => {
    if (!selectedCourse) return [];
    return assessments.filter((a) => a.courseCode === selectedCourse.code);
  }, [assessments, selectedCourse]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            Courses &amp; Grades
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Inspect enrolled subjects, credit hours, attendance, and weekly syllabus modules.
          </p>
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
          {filtered.length} courses <span aria-hidden="true">·</span> {totalCreditsShown} credits
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <label htmlFor="course-search" className="sr-only">
              Search courses by code, title, or lecturer
            </label>
            <Search
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="course-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search code, subject, or lecturer..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
            />
          </div>

          <div
            className="inline-flex items-center p-1 bg-[#F3F5F9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg self-start"
            role="group"
            aria-label="Filter by semester"
          >
            {(['Current', 'Previous', 'All'] as const).map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => setSemester(seg)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  semester === seg
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs border border-slate-200/80 dark:border-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {seg === 'All' ? 'All Semesters' : `${seg} Sem`}
              </button>
            ))}
          </div>
        </div>

        {/* Table / Grid View Toggle */}
        <div
          className="inline-flex items-center p-1 bg-[#F3F5F9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg self-start"
          role="group"
          aria-label="View layout"
        >
          <button
            type="button"
            onClick={() => setLayout('table')}
            aria-label="Table view"
            aria-pressed={layout === 'table'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              layout === 'table'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs border border-slate-200/80 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Table</span>
          </button>
          <button
            type="button"
            onClick={() => setLayout('grid')}
            aria-label="Grid view"
            aria-pressed={layout === 'grid'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              layout === 'grid'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs border border-slate-200/80 dark:border-slate-700'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Grid</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            No courses match your current search or semester filter.
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Try clearing your search query or switching to All Semesters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSemester('All');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-950 rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : layout === 'table' ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F3F5F9] dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Course Title</th>
                  <th className="py-3 px-4">Lecturer</th>
                  <th className="py-3 px-4 text-right">Credits</th>
                  <th className="py-3 px-4 text-right">Attendance</th>
                  <th className="py-3 px-4 text-right">Score</th>
                  <th className="py-3 px-4 text-right">Grade</th>
                  <th className="py-3 px-4 text-right">Syllabus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {filtered.map((course) => (
                  <tr
                    key={course.code}
                    className="hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
                      {course.code}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {course.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {course.schedule} <span aria-hidden="true">·</span> {course.room}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {course.lecturer}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {course.credits}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {course.attendancePct}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                      {course.currentScore}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-semibold text-slate-900 dark:text-slate-100">
                      {course.letterGrade}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className="px-3 py-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 rounded-md transition-colors whitespace-nowrap"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((course) => (
            <article
              key={course.code}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                  <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                    {course.code}
                  </span>
                  <span className="font-mono tabular-nums">
                    {course.credits} Credits <span aria-hidden="true">·</span> Grade{' '}
                    {course.letterGrade}
                  </span>
                </div>
                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {course.title}
                </h2>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {course.lecturer} <span aria-hidden="true">·</span> {course.schedule}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Current Score</span>
                  <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                    {course.currentScore}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-700 dark:bg-indigo-500 rounded-full"
                    style={{width: `${course.currentScore}%`}}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(course)}
                  className="w-full py-2 px-3 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F3F5F9] dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 hover:text-indigo-800 dark:hover:text-indigo-300 rounded-lg transition-colors"
                >
                  Open Syllabus &amp; Modules
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Course Syllabus Drawer / Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 dark:bg-slate-950/75"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-drawer-title"
        >
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 h-full overflow-y-auto border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-mono text-indigo-700 dark:text-indigo-400">
                    {selectedCourse.code} <span aria-hidden="true">·</span>{' '}
                    {selectedCourse.semesterLabel}
                  </p>
                  <h2
                    id="course-drawer-title"
                    className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-slate-100"
                  >
                    {selectedCourse.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label="Close course details"
                  className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-[#F3F5F9] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg p-3.5 text-center">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Credits</p>
                  <p className="font-mono text-base font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {selectedCourse.credits}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Attendance</p>
                  <p className="font-mono text-base font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {selectedCourse.attendancePct}%
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Standing</p>
                  <p className="font-mono text-base font-semibold text-indigo-700 dark:text-indigo-400 tabular-nums">
                    {selectedCourse.letterGrade} ({selectedCourse.currentScore}%)
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                  Course Synopsis
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedCourse.description}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  Instructor: {selectedCourse.lecturer} ({selectedCourse.lecturerEmail})
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2.5">
                  Weekly Syllabus Modules
                </h3>
                <ul className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
                  {selectedCourse.modules.map((mod) => (
                    <li
                      key={mod.week}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {mod.completed ? (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span className="text-slate-800 dark:text-slate-200 truncate">
                          {mod.topic}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                        {mod.week}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Linked Assessments ({courseAssessments.length})
                </h3>
                {courseAssessments.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No active assessments recorded for this course.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {courseAssessments.map((asg) => (
                      <li
                        key={asg.id}
                        className="p-3 bg-[#FAFBFD] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 dark:text-slate-100 truncate">
                            {asg.title}
                          </p>
                          <p className="text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                            Due {asg.dueDate} <span aria-hidden="true">·</span> {asg.weightPct}%
                          </p>
                        </div>
                        <span className="font-medium text-slate-700 dark:text-slate-300 shrink-0">
                          {asg.status}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCourse(null)}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
