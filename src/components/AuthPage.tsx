import React, {useState} from 'react';
import {AlertCircle, ArrowRight, Eye, EyeOff, GraduationCap, KeyRound} from 'lucide-react';
import campusHeroImg from '../assets/images/campus_editorial_hero_1795836818427.jpg';
import {AuthMode, StudentAccount} from '../types/academic';
import {
  authenticateUser,
  validateLoginInput,
  validateRegisterInput,
} from '../utils/academicLogic';

interface AuthPageProps {
  accounts: StudentAccount[];
  onLoginSuccess: (account: StudentAccount) => void;
  onRegisterAccount: (account: StudentAccount) => void;
}

/**
 * Simulated Authentication Gate (Login & Register).
 * Validates inputs cleanly with inline field feedback and accessible error alerts.
 */
export const AuthPage: React.FC<AuthPageProps> = ({
  accounts,
  onLoginSuccess,
  onRegisterAccount,
}) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [imgError, setImgError] = useState(false);

  // Login state
  const [identifier, setIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);

  // Register state
  const [fullName, setFullName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState(
    'Bachelor of Information Science (Hons.) Information Systems Management'
  );
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);

  // Feedback state
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [authAlert, setAuthAlert] = useState<string | null>(null);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setFieldErrors({});
    setAuthAlert(null);
  };

  const handleFillDemo = () => {
    setMode('login');
    setIdentifier('2024849818');
    setLoginPassword('ims566demo');
    setFieldErrors({});
    setAuthAlert(null);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthAlert(null);

    const validation = validateLoginInput(identifier, loginPassword);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setAuthAlert('Please correct the highlighted fields before signing in.');
      return;
    }

    setFieldErrors({});
    const result = authenticateUser(identifier, loginPassword, accounts);
    if (result.error || !result.user) {
      setAuthAlert(result.error || 'Authentication failed.');
      return;
    }

    onLoginSuccess(result.user);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthAlert(null);

    const validation = validateRegisterInput(
      {
        fullName,
        studentId,
        email,
        program,
        password: regPassword,
        confirmPassword,
      },
      accounts
    );

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setAuthAlert('Please review your registration details below.');
      return;
    }

    setFieldErrors({});
    const newAccount: StudentAccount = {
      id: `acc-${Date.now()}`,
      studentId: studentId.trim(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      program: program.trim(),
      semester: 'Semester 5 · 2026/2027',
      password: regPassword,
    };

    onRegisterAccount(newAccount);
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] flex flex-col">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Editorial Showcase Column */}
        <section className="hidden lg:flex lg:col-span-5 relative bg-slate-900 text-white overflow-hidden flex-col justify-between p-10">
          {!imgError ? (
            <img
              src={campusHeroImg}
              alt="Sunlit university library reading hall"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover opacity-75"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-800" />
          )}

          {/* Measured contrast scrim for WCAG AA text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/60" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <GraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-white">
              Scholaris
            </span>
          </div>

          <div className="relative z-10 space-y-5 max-w-md">
            <p className="text-xs font-mono tracking-wide text-indigo-200">
              Academic Workspace · Semester 5 · 2026/2027
            </p>
            <h1 className="font-display text-3xl xl:text-4xl font-semibold leading-tight text-white">
              Your coursework, grades, and deadlines in one calm place.
            </h1>
            <p className="text-sm leading-relaxed text-slate-200">
              Track cumulative GPA trends, inspect module syllabi, submit pending
              assessments, and organize structured study materials across every
              semester.
            </p>
            <div className="pt-4 border-t border-white/15 flex items-center gap-6 text-xs text-slate-300">
              <span>GPA Analytics</span>
              <span aria-hidden="true">·</span>
              <span>Course Ledger</span>
              <span aria-hidden="true">·</span>
              <span>Resource Hub</span>
            </div>
          </div>
        </section>

        {/* Right Authentication Form Column */}
        <main className="lg:col-span-7 flex flex-col justify-center px-6 py-10 sm:px-12 lg:px-16 xl:px-24 bg-[#FAFBFD]">
          <div className="w-full max-w-md mx-auto">
            {/* Mobile Brand Header */}
            <div className="flex items-center gap-2.5 mb-8 lg:hidden">
              <div className="w-8 h-8 rounded-lg bg-indigo-700 flex items-center justify-center text-white">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
              </div>
              <span className="font-display text-lg font-semibold text-slate-900">
                Scholaris
              </span>
            </div>

            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold text-slate-900 tracking-tight">
                {mode === 'login' ? 'Sign in to Student Portal' : 'Create Student Account'}
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                {mode === 'login'
                  ? 'Enter your Student ID or university email to access your academic workspace.'
                  : 'Register a local student profile to explore courses and assessments.'}
              </p>
            </div>

            {/* Segmented Mode Switcher */}
            <div
              className="grid grid-cols-2 gap-1 p-1 bg-[#F3F5F9] border border-slate-200 rounded-lg mb-6"
              role="tablist"
              aria-label="Authentication mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => switchMode('login')}
                className={`py-2 px-4 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'login'
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => switchMode('register')}
                className={`py-2 px-4 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  mode === 'register'
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Register
              </button>
            </div>

            {/* Accessible Error Banner */}
            {authAlert && (
              <div
                role="alert"
                className="mb-5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 flex items-start gap-2.5 text-sm"
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                <span>{authAlert}</span>
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="login-identifier"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Student ID or Email
                  </label>
                  <input
                    id="login-identifier"
                    type="text"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="e.g. 2024849818 or muhammad.syahin@scholaris.edu"
                    aria-invalid={Boolean(fieldErrors.identifier)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 transition-colors ${
                      fieldErrors.identifier ? 'border-red-400' : 'border-slate-300'
                    }`}
                  />
                  {fieldErrors.identifier && (
                    <p className="mt-1 text-xs text-red-700">{fieldErrors.identifier}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showLoginPass ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      aria-invalid={Boolean(fieldErrors.password)}
                      className={`w-full px-3.5 py-2.5 pr-10 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 transition-colors ${
                        fieldErrors.password ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPass((v) => !v)}
                      aria-label={showLoginPass ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800 rounded"
                    >
                      {showLoginPass ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p className="mt-1 text-xs text-red-700">{fieldErrors.password}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
                >
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} noValidate className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="reg-name"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Full Name
                    </label>
                    <input
                      id="reg-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Nurul Izzah"
                      className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 ${
                        fieldErrors.fullName ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-student-id"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Student ID
                    </label>
                    <input
                      id="reg-student-id"
                      type="text"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      placeholder="e.g. 2024551234"
                      className={`w-full px-3.5 py-2 text-sm font-mono bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 ${
                        fieldErrors.studentId ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {fieldErrors.studentId && (
                      <p className="mt-1 text-xs text-red-700">{fieldErrors.studentId}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-medium text-slate-800 mb-1"
                  >
                    University Email
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@scholaris.edu"
                    className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 ${
                      fieldErrors.email ? 'border-red-400' : 'border-slate-300'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-program"
                    className="block text-sm font-medium text-slate-800 mb-1"
                  >
                    Academic Program
                  </label>
                  <input
                    id="reg-program"
                    type="text"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 ${
                      fieldErrors.program ? 'border-red-400' : 'border-slate-300'
                    }`}
                  />
                  {fieldErrors.program && (
                    <p className="mt-1 text-xs text-red-700">{fieldErrors.program}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="reg-password"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="reg-password"
                        type={showRegPass ? 'text' : 'password'}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        className={`w-full px-3.5 py-2 pr-9 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 ${
                          fieldErrors.password ? 'border-red-400' : 'border-slate-300'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPass((v) => !v)}
                        aria-label={showRegPass ? 'Hide password' : 'Show password'}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-800"
                      >
                        {showRegPass ? (
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <p className="mt-1 text-xs text-red-700">{fieldErrors.password}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="reg-confirm"
                      className="block text-sm font-medium text-slate-800 mb-1"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="reg-confirm"
                      type={showRegPass ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className={`w-full px-3.5 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-600/20 focus:border-indigo-700 ${
                        fieldErrors.confirmPassword ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {fieldErrors.confirmPassword && (
                      <p className="mt-1 text-xs text-red-700">
                        {fieldErrors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
                >
                  <span>Create Account & Continue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}

            {/* Demo Credentials Box for Evaluator Testing */}
            <div className="mt-6 p-4 rounded-lg bg-[#F3F5F9] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-800">
                  <KeyRound className="w-3.5 h-3.5 text-indigo-700" aria-hidden="true" />
                  <span>Demo Credentials</span>
                </div>
                <p className="text-xs font-mono text-slate-600 tabular-nums">
                  ID: 2024849818 <span aria-hidden="true">·</span> Pass: ims566demo
                </p>
              </div>
              <button
                type="button"
                onClick={handleFillDemo}
                className="px-3 py-1.5 text-xs font-medium text-indigo-700 bg-white border border-indigo-200 hover:border-indigo-300 hover:bg-indigo-50 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Fill Demo Credentials
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
