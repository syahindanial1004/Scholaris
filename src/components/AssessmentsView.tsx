import React, {useMemo, useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Search,
  Send,
  X,
} from 'lucide-react';
import {
  Assessment,
  AssessmentPriority,
  AssessmentStatus,
  AssessmentType,
  Course,
} from '../types/academic';
import {filterAndSortAssessments} from '../utils/academicLogic';

interface AssessmentsViewProps {
  assessments: Assessment[];
  courses: Course[];
  modalOpen: boolean;
  onSetModalOpen: (open: boolean) => void;
  onToggleStatus: (id: string) => void;
  onAddAssessment: (assessment: Assessment) => void;
}

/**
 * Data View 2: Assessments & Deadlines
 * Structured ledger of coursework, quizzes, labs, and exams with status filtering,
 * priority sorting, submission toggles, and an Add Assessment modal.
 */
export const AssessmentsView: React.FC<AssessmentsViewProps> = ({
  assessments,
  courses,
  modalOpen,
  onSetModalOpen,
  onToggleStatus,
  onAddAssessment,
}) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | AssessmentStatus>('All');
  const [sortBy, setSortBy] = useState<'dueDate' | 'weightPct' | 'priority'>('dueDate');

  // Add Assessment Modal Form State
  const currentCourses = useMemo(
    () => courses.filter((c) => c.semester === 'Current'),
    [courses]
  );
  const [newTitle, setNewTitle] = useState('');
  const [newCourseCode, setNewCourseCode] = useState(
    currentCourses[0]?.code ?? 'IMS566'
  );
  const [newType, setNewType] = useState<AssessmentType>('Assignment');
  const [newDueDate, setNewDueDate] = useState('2026-12-15');
  const [newWeight, setNewWeight] = useState('15');
  const [newPriority, setNewPriority] = useState<AssessmentPriority>('Medium');
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = useMemo(
    () => filterAndSortAssessments(assessments, {query, status: statusFilter, sortBy}),
    [assessments, query, statusFilter, sortBy]
  );

  const handleCreateAssessment = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    const weight = Number(newWeight);

    if (!title || title.length < 3) {
      setFormError('Please enter an assessment title (at least 3 characters).');
      return;
    }
    if (!newDueDate) {
      setFormError('Please select a due date.');
      return;
    }
    if (Number.isNaN(weight) || weight <= 0 || weight > 100) {
      setFormError('Weight percentage must be between 1 and 100.');
      return;
    }

    setFormError(null);
    onAddAssessment({
      id: `asg-${Date.now()}`,
      courseCode: newCourseCode,
      title,
      type: newType,
      dueDate: newDueDate,
      weightPct: weight,
      score: null,
      maxScore: 100,
      status: 'Pending',
      priority: newPriority,
    });

    setNewTitle('');
    setNewWeight('15');
    onSetModalOpen(false);
  };

  const renderStatusLabel = (status: AssessmentStatus) => {
    if (status === 'Graded') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Graded</span>
        </span>
      );
    }
    if (status === 'Submitted') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-400">
          <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Submitted</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Pending</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            Assessments &amp; Deadlines
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Track assignment submissions, lab deadlines, exam weights, and recorded marks.
          </p>
        </div>

        <div className="text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums whitespace-nowrap">
          {filtered.length} shown <span aria-hidden="true">·</span>{' '}
          {assessments.filter((a) => a.status === 'Pending').length} pending
        </div>
      </div>

      {/* Filters & Sorting */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
          <div className="relative flex-1 max-w-sm">
            <label htmlFor="assessment-search" className="sr-only">
              Search assessments
            </label>
            <Search
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="assessment-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, course, or type..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
            />
          </div>

          <div
            className="inline-flex items-center p-1 bg-[#F3F5F9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto self-start"
            role="group"
            aria-label="Filter by assessment status"
          >
            {(['All', 'Pending', 'Submitted', 'Graded'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === st
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs border border-slate-200/80 dark:border-slate-700'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 self-start lg:self-auto">
          <label
            htmlFor="assessment-sort"
            className="text-xs text-slate-600 dark:text-slate-400 whitespace-nowrap"
          >
            Sort by:
          </label>
          <select
            id="assessment-sort"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'dueDate' | 'weightPct' | 'priority')
            }
            className="px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
          >
            <option value="dueDate">Due Date (Earliest)</option>
            <option value="weightPct">Weight % (Highest)</option>
            <option value="priority">Priority Level</option>
          </select>
        </div>
      </div>

      {/* Assessments Table */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            No assessments found matching your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setStatusFilter('All');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-950 rounded-lg transition-colors"
          >
            Show All Assessments
          </button>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F3F5F9] dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-4">Course</th>
                  <th className="py-3 px-4">Assessment Title</th>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4 text-right">Weight</th>
                  <th className="py-3 px-4 text-right">Score</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-400 whitespace-nowrap">
                      {item.courseCode}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-medium text-slate-900 dark:text-slate-100">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.type} <span aria-hidden="true">·</span> {item.priority} Priority
                      </p>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {item.dueDate}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-700 dark:text-slate-300">
                      {item.weightPct}%
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-900 dark:text-slate-100">
                      {item.score !== null ? `${item.score}/${item.maxScore}` : '—'}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {renderStatusLabel(item.status)}
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      {item.status === 'Graded' ? (
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          Finalized
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onToggleStatus(item.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                            item.status === 'Pending'
                              ? 'text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-950'
                              : 'text-slate-700 dark:text-slate-200 bg-[#F3F5F9] dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-200/70 dark:hover:bg-slate-700'
                          }`}
                        >
                          {item.status === 'Pending' ? 'Mark Submitted' : 'Reopen'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Assessment Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 dark:bg-slate-950/75"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-assessment-title"
        >
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 mb-4">
              <h2
                id="add-assessment-title"
                className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100"
              >
                Log New Assessment
              </h2>
              <button
                type="button"
                onClick={() => {
                  setFormError(null);
                  onSetModalOpen(false);
                }}
                aria-label="Close modal"
                className="p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-red-800 dark:text-red-300 text-xs flex items-center gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleCreateAssessment} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="new-asg-title"
                  className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1"
                >
                  Assessment Title
                </label>
                <input
                  id="new-asg-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Lab 5: Responsive CSS Grid Layout"
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="new-asg-course"
                    className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Course
                  </label>
                  <select
                    id="new-asg-course"
                    value={newCourseCode}
                    onChange={(e) => setNewCourseCode(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
                  >
                    {currentCourses.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="new-asg-type"
                    className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Type
                  </label>
                  <select
                    id="new-asg-type"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as AssessmentType)}
                    className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
                  >
                    <option value="Assignment">Assignment</option>
                    <option value="Lab">Lab</option>
                    <option value="Quiz">Quiz</option>
                    <option value="Exam">Exam</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="new-asg-date"
                    className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Due Date
                  </label>
                  <input
                    id="new-asg-date"
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-asg-weight"
                    className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Weight (%)
                  </label>
                  <input
                    id="new-asg-weight"
                    type="number"
                    min="1"
                    max="100"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="new-asg-priority"
                    className="block text-xs font-medium text-slate-800 dark:text-slate-200 mb-1"
                  >
                    Priority
                  </label>
                  <select
                    id="new-asg-priority"
                    value={newPriority}
                    onChange={(e) =>
                      setNewPriority(e.target.value as AssessmentPriority)
                    }
                    className="w-full px-2.5 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setFormError(null);
                    onSetModalOpen(false);
                  }}
                  className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F3F5F9] dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-medium text-white bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 rounded-lg transition-colors"
                >
                  Save Assessment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
