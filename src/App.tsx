/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useMemo, useState} from 'react';
import {AppShell} from './components/AppShell';
import {AssessmentsView} from './components/AssessmentsView';
import {AuthPage} from './components/AuthPage';
import {CoursesView} from './components/CoursesView';
import {DashboardView} from './components/DashboardView';
import {ResourcesView} from './components/ResourcesView';
import {
  INITIAL_ACCOUNTS,
  SEED_ASSESSMENTS,
  SEED_COURSES,
  SEED_RESOURCES,
  SEED_SEMESTERS,
} from './data/seedData';
import {
  Assessment,
  PortalRoute,
  StudentAccount,
  StudyResource,
} from './types/academic';
import {computeAcademicSummary} from './utils/academicLogic';
import {
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  ThemeMode,
  toggleThemeMode,
} from './utils/theme';

const STORAGE_KEYS = {
  accounts: 'scholaris_accounts_v1',
  session: 'scholaris_session_v1',
  assessments: 'scholaris_assessments_v1',
  resources: 'scholaris_resources_v1',
};

const VALID_ROUTES: PortalRoute[] = [
  'dashboard',
  'courses',
  'assessments',
  'resources',
];

const ROUTE_META_TITLES: Record<PortalRoute, string> = {
  dashboard: 'Dashboard · Scholaris Student Portal',
  courses: 'Courses & Grades · Scholaris Student Portal',
  assessments: 'Assessments & Deadlines · Scholaris Student Portal',
  resources: 'Study Resources · Scholaris Student Portal',
};

function parseHashRoute(): PortalRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (VALID_ROUTES.includes(hash as PortalRoute)) {
    return hash as PortalRoute;
  }
  return 'dashboard';
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
    } catch {
      return 'light';
    }
  });

  const [accounts, setAccounts] = useState<StudentAccount[]>(() =>
    loadFromStorage(STORAGE_KEYS.accounts, INITIAL_ACCOUNTS)
  );

  const [currentUser, setCurrentUser] = useState<StudentAccount | null>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return INITIAL_ACCOUNTS[0];
    }
    return loadFromStorage<StudentAccount | null>(STORAGE_KEYS.session, null);
  });

  const [activeRoute, setActiveRoute] = useState<PortalRoute>(() =>
    parseHashRoute()
  );

  const [assessments, setAssessments] = useState<Assessment[]>(() =>
    loadFromStorage(STORAGE_KEYS.assessments, SEED_ASSESSMENTS)
  );

  const [resources, setResources] = useState<StudyResource[]>(() =>
    loadFromStorage(STORAGE_KEYS.resources, SEED_RESOURCES)
  );

  const [addAssessmentModalOpen, setAddAssessmentModalOpen] = useState(false);

  // Sync light/dark class on <html> and persist user theme preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  // Persist accounts, active session, assessments, and resources in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [accounts]);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(
          STORAGE_KEYS.session,
          JSON.stringify(currentUser)
        );
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.session);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.assessments,
        JSON.stringify(assessments)
      );
    } catch {
      // Ignore storage errors
    }
  }, [assessments]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.resources,
        JSON.stringify(resources)
      );
    } catch {
      // Ignore storage errors
    }
  }, [resources]);

  // Synchronize hash routing for GitHub Pages compatibility
  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update document title dynamically based on authentication and active section
  useEffect(() => {
    if (!currentUser) {
      document.title = 'Sign In · Scholaris Student Portal';
    } else {
      document.title = ROUTE_META_TITLES[activeRoute];
    }
  }, [currentUser, activeRoute]);

  const navigate = (route: PortalRoute) => {
    setActiveRoute(route);
    window.location.hash = `#/${route}`;
  };

  const handleToggleTheme = () => {
    setTheme((prev) => toggleThemeMode(prev));
  };

  const handleLoginSuccess = (account: StudentAccount) => {
    setCurrentUser(account);
    navigate('dashboard');
  };

  const handleRegisterAccount = (newAccount: StudentAccount) => {
    setAccounts((prev) => [...prev, newAccount]);
    setCurrentUser(newAccount);
    navigate('dashboard');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setAddAssessmentModalOpen(false);
  };

  const handleToggleAssessmentStatus = (id: string) => {
    setAssessments((prev) =>
      prev.map((item) => {
        if (item.id !== id || item.status === 'Graded') return item;
        return {
          ...item,
          status: item.status === 'Pending' ? 'Submitted' : 'Pending',
        };
      })
    );
  };

  const handleAddAssessment = (newItem: Assessment) => {
    setAssessments((prev) => [newItem, ...prev]);
  };

  const handleToggleBookmark = (id: string) => {
    setResources((prev) =>
      prev.map((res) =>
        res.id === id ? {...res, bookmarked: !res.bookmarked} : res
      )
    );
  };

  const handleQuickAddAssessment = () => {
    navigate('assessments');
    setAddAssessmentModalOpen(true);
  };

  const summary = useMemo(
    () => computeAcademicSummary(SEED_SEMESTERS, SEED_COURSES, assessments),
    [assessments]
  );

  if (!currentUser) {
    return (
      <AuthPage
        accounts={accounts}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onLoginSuccess={handleLoginSuccess}
        onRegisterAccount={handleRegisterAccount}
      />
    );
  }

  return (
    <AppShell
      user={currentUser}
      activeRoute={activeRoute}
      pendingCount={summary.pendingAssessmentCount}
      theme={theme}
      onToggleTheme={handleToggleTheme}
      onNavigate={navigate}
      onSignOut={handleSignOut}
      onQuickAddAssessment={handleQuickAddAssessment}
    >
      {activeRoute === 'dashboard' && (
        <DashboardView
          user={currentUser}
          summary={summary}
          semesters={SEED_SEMESTERS}
          courses={SEED_COURSES}
          assessments={assessments}
          resources={resources}
          theme={theme}
          onNavigate={navigate}
          onToggleAssessmentStatus={handleToggleAssessmentStatus}
        />
      )}

      {activeRoute === 'courses' && (
        <CoursesView courses={SEED_COURSES} assessments={assessments} />
      )}

      {activeRoute === 'assessments' && (
        <AssessmentsView
          assessments={assessments}
          courses={SEED_COURSES}
          modalOpen={addAssessmentModalOpen}
          onSetModalOpen={setAddAssessmentModalOpen}
          onToggleStatus={handleToggleAssessmentStatus}
          onAddAssessment={handleAddAssessment}
        />
      )}

      {activeRoute === 'resources' && (
        <ResourcesView
          resources={resources}
          courses={SEED_COURSES}
          onToggleBookmark={handleToggleBookmark}
        />
      )}
    </AppShell>
  );
}
