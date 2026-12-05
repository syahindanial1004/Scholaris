import React, {useMemo, useState} from 'react';
import {Bookmark, BookOpen, Search, X} from 'lucide-react';
import {Course, ResourceCategory, StudyResource} from '../types/academic';
import {filterResources} from '../utils/academicLogic';

interface ResourcesViewProps {
  resources: StudyResource[];
  courses: Course[];
  onToggleBookmark: (id: string) => void;
}

const CATEGORIES: ('All' | ResourceCategory)[] = [
  'All',
  'Lecture Notes',
  'Lab Sheet',
  'Past Paper',
  'Reference',
];

/**
 * Data View 3: Study Resources & Content Hub
 * Demonstrates structured web content organization: taxonomy categories,
 * course filtering, keyword search, bookmarking, and article reader modal.
 */
export const ResourcesView: React.FC<ResourcesViewProps> = ({
  resources,
  courses,
  onToggleBookmark,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | ResourceCategory>('All');
  const [courseCode, setCourseCode] = useState('All');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [activeResource, setActiveResource] = useState<StudyResource | null>(null);

  const uniqueCourseCodes = useMemo(
    () => Array.from(new Set(courses.filter((c) => c.semester === 'Current').map((c) => c.code))),
    [courses]
  );

  const filtered = useMemo(
    () => filterResources(resources, {query, category, courseCode, bookmarkedOnly}),
    [resources, query, category, courseCode, bookmarkedOnly]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100 tracking-tight">
            Study Resources &amp; Content Hub
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Organized lecture notes, lab guides, and past papers indexed by course and topic.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setBookmarkedOnly((v) => !v)}
          aria-pressed={bookmarkedOnly}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap self-start sm:self-auto ${
            bookmarkedOnly
              ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{bookmarkedOnly ? 'Showing Bookmarked' : 'Bookmarked Only'}</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          className="inline-flex items-center p-1 bg-[#F3F5F9] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-x-auto self-start max-w-full"
          role="group"
          aria-label="Filter by resource category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs border border-slate-200/80 dark:border-slate-700'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <label htmlFor="resource-search" className="sr-only">
              Search study resources
            </label>
            <Search
              className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="resource-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic or title..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="resource-course-filter" className="sr-only">
              Filter by course code
            </label>
            <select
              id="resource-course-filter"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="px-3 py-2 text-xs font-medium bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 dark:focus:border-indigo-500"
            >
              <option value="All">All Courses</option>
              {uniqueCourseCodes.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Resource Cards Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
            No study resources match the selected filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setCourseCode('All');
              setBookmarkedOnly(false);
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-950 rounded-lg transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((res) => (
            <article
              key={res.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                      {res.courseCode}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{res.category}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{res.readingTime}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(res.id)}
                    aria-label={
                      res.bookmarked
                        ? `Remove bookmark for ${res.title}`
                        : `Bookmark ${res.title}`
                    }
                    aria-pressed={res.bookmarked}
                    className={`p-1.5 rounded-md transition-colors ${
                      res.bookmarked
                        ? 'text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60'
                        : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={res.bookmarked ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <h2 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {res.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {res.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {res.author} <span aria-hidden="true">·</span> Updated{' '}
                  <span className="font-mono tabular-nums">{res.updatedAt}</span>
                </span>

                <button
                  type="button"
                  onClick={() => setActiveResource(res)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Read Summary</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Structured Resource Reader Modal */}
      {activeResource && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 dark:bg-slate-950/75"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-reader-title"
        >
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-lg space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                    {activeResource.courseCode}
                  </span>{' '}
                  <span aria-hidden="true">·</span> {activeResource.category}{' '}
                  <span aria-hidden="true">·</span> {activeResource.readingTime}
                </p>
                <h2
                  id="resource-reader-title"
                  className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-slate-100"
                >
                  {activeResource.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveResource(null)}
                aria-label="Close resource summary"
                className="p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-1">
                  Overview
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {activeResource.summary}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  Indexed Topics
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {activeResource.keyTopics.join(' · ')}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Prepared by {activeResource.author}</span>
                <span className="font-mono tabular-nums">
                  Last revised {activeResource.updatedAt}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onToggleBookmark(activeResource.id);
                  setActiveResource((prev) =>
                    prev ? {...prev, bookmarked: !prev.bookmarked} : null
                  );
                }}
                className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F3F5F9] dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                {activeResource.bookmarked ? 'Remove Bookmark' : 'Bookmark Resource'}
              </button>
              <button
                type="button"
                onClick={() => setActiveResource(null)}
                className="px-4 py-2 text-xs font-medium text-white bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
