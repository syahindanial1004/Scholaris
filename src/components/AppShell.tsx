import React, {useState} from 'react';
import {
  BookOpen,
  ClipboardCheck,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import studentAvatarImg from '../assets/images/student_avatar_profile_1795836817687.jpg';
import {PortalRoute, StudentAccount} from '../types/academic';
import {ThemeMode} from '../utils/theme';

interface AppShellProps {
  user: StudentAccount;
  activeRoute: PortalRoute;
  pendingCount: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (route: PortalRoute) => void;
  onSignOut: () => void;
  onQuickAddAssessment: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: PortalRoute;
  label: string;
  icon: React.ComponentType<{className?: string}>;
}[] = [
  {id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard},
  {id: 'courses', label: 'Courses & Grades', icon: BookOpen},
  {id: 'assessments', label: 'Assessments', icon: ClipboardCheck},
  {id: 'resources', label: 'Study Resources', icon: FolderKanban},
];

const ROUTE_TITLES: Record<PortalRoute, string> = {
  dashboard: 'Academic Overview',
  courses: 'Courses & Grades',
  assessments: 'Assessments & Deadlines',
  resources: 'Study Resources',
};

/**
 * Responsive Application Shell:
 * - Desktop: fixed 248px sidebar + contextual top bar
 * - Mobile: compact sticky top bar (<= 60px) + slide-over navigation drawer
 * - Theme: light/dark toggle synchronized across top bar, sidebar, and mobile drawer
 * - Footer: structured 3-column academic & editable student metadata footer
 */
export const AppShell: React.FC<AppShellProps> = ({
  user,
  activeRoute,
  pendingCount,
  theme,
  onToggleTheme,
  onNavigate,
  onSignOut,
  onQuickAddAssessment,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  const handleSelectRoute = (route: PortalRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const initials = user.fullName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#FAFBFD] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row transition-colors">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[248px] lg:shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 min-h-screen sticky top-0 h-screen">
        <div className="px-5 h-16 flex items-center gap-2.5 border-b border-slate-200 dark:border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-indigo-700 dark:bg-indigo-600 flex items-center justify-center text-white shrink-0">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
          </div>
          <a
            href="#/dashboard"
            onClick={(e) => {
              e.preventDefault();
              handleSelectRoute('dashboard');
            }}
            className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap"
          >
            Scholaris
          </a>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectRoute(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive
                        ? 'text-indigo-700 dark:text-indigo-400'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                {item.id === 'assessments' && pendingCount > 0 && (
                  <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                    {pendingCount}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Student Profile Summary & Sign Out */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            {!avatarError ? (
              <img
                src={studentAvatarImg}
                alt={user.fullName}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-slate-700 shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 flex items-center justify-center text-xs font-semibold shrink-0">
                {initials}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                {user.fullName}
              </p>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums truncate">
                {user.studentId}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-[#F3F5F9] dark:bg-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar (Desktop Breadcrumb + Theme + Action, Mobile Compact Header <= 60px) */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xs border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 -ml-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-slate-500 dark:text-slate-400 whitespace-nowrap">
                Scholaris
              </span>
              <span
                className="hidden sm:inline text-slate-300 dark:text-slate-700"
                aria-hidden="true"
              >
                /
              </span>
              <span className="font-medium text-slate-900 dark:text-slate-100 truncate">
                {ROUTE_TITLES[activeRoute]}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              className="inline-flex items-center justify-center p-2 text-slate-600 dark:text-slate-300 bg-[#F3F5F9] dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-700" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onQuickAddAssessment}
              aria-label="Log Assessment"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 text-xs font-medium text-white bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Log Assessment</span>
              <span className="sm:hidden">Log Task</span>
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div
              className="fixed inset-0 bg-slate-900/50 dark:bg-slate-950/70"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-indigo-700 dark:bg-indigo-600 flex items-center justify-center text-white">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                      Scholaris
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-5 space-y-1" aria-label="Mobile navigation links">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeRoute === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#/${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectRoute(item.id);
                        }}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium ${
                          isActive
                            ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </span>
                        {item.id === 'assessments' && pendingCount > 0 && (
                          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                            {pendingCount}
                          </span>
                        )}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {user.fullName}
                  </p>
                  <p className="font-mono tabular-nums">{user.studentId}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 bg-[#F3F5F9] dark:bg-slate-800 rounded-lg"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-[1200px] w-full mx-auto">
          {children}
        </main>

        {/* Semantic Content-Managed Footer with Editable Placeholder Student Metadata */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-auto">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <GraduationCap
                    className="w-4 h-4 text-indigo-700 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  <span className="font-display font-semibold text-slate-900 dark:text-slate-100">
                    Scholaris Student Portal
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-xs">
                  Structured academic dashboard for tracking course progress,
                  assessment deadlines, and curated study content across semesters.
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2.5">
                  Portal Navigation
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#/${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectRoute(item.id);
                        }}
                        className="hover:text-indigo-700 dark:hover:text-indigo-400 transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100 mb-2.5">
                  Project & Student Details
                </h3>
                <dl className="space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  <div>
                    <dt className="inline font-medium text-slate-700 dark:text-slate-300">
                      Student:{' '}
                    </dt>
                    <dd className="inline">[Muhammad Syahin Danial Bin Mohd Yusri]</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-slate-700 dark:text-slate-300">
                      Student ID:{' '}
                    </dt>
                    <dd className="inline font-mono">[2024849818]</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-slate-700 dark:text-slate-300">
                      Course:{' '}
                    </dt>
                    <dd className="inline">[IMS566 · NSIMBSF7A]</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <p>© 2026 Scholaris Academic Portal · Individual Web Application Project</p>
              <p className="font-mono">Semester 5 · 2026/2027 Academic Session</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
