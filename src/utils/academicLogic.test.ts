import test from 'node:test';
import assert from 'node:assert/strict';
import {
  authenticateUser,
  computeAcademicSummary,
  filterAndSortAssessments,
  filterCourses,
  filterResources,
  validateLoginInput,
  validateRegisterInput,
} from './academicLogic';
import {
  INITIAL_ACCOUNTS,
  SEED_ASSESSMENTS,
  SEED_COURSES,
  SEED_RESOURCES,
  SEED_SEMESTERS,
} from '../data/seedData';

test('validateLoginInput catches empty fields and short passwords', () => {
  const emptyResult = validateLoginInput('', '');
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.identifier);
  assert.ok(emptyResult.errors.password);

  const shortPass = validateLoginInput('2024100881', '123');
  assert.equal(shortPass.valid, false);
  assert.ok(shortPass.errors.password);

  const validResult = validateLoginInput('2024100881', 'ims566demo');
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('validateRegisterInput catches duplicate IDs, invalid emails, and mismatched passwords', () => {
  const bad = validateRegisterInput(
    {
      fullName: 'A',
      studentId: '2024100881',
      email: 'not-an-email',
      program: '',
      password: 'password123',
      confirmPassword: 'password999',
    },
    INITIAL_ACCOUNTS
  );
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.studentId);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.program);
  assert.ok(bad.errors.confirmPassword);

  const good = validateRegisterInput(
    {
      fullName: 'Nurul Izzah',
      studentId: '2024999111',
      email: 'nurul.izzah@scholaris.edu',
      program: 'Information Systems Management',
      password: 'securepass',
      confirmPassword: 'securepass',
    },
    INITIAL_ACCOUNTS
  );
  assert.equal(good.valid, true);
});

test('authenticateUser accepts valid demo ID or email and rejects wrong password', () => {
  const byId = authenticateUser('2024100881', 'ims566demo', INITIAL_ACCOUNTS);
  assert.equal(byId.error, null);
  assert.equal(byId.user?.fullName, 'Amina Rahman');

  const byEmail = authenticateUser(
    'amina.rahman@scholaris.edu',
    'ims566demo',
    INITIAL_ACCOUNTS
  );
  assert.equal(byEmail.error, null);
  assert.equal(byEmail.user?.studentId, '2024100881');

  const wrong = authenticateUser('2024100881', 'wrongpass', INITIAL_ACCOUNTS);
  assert.equal(wrong.user, null);
  assert.ok(wrong.error);
});

test('computeAcademicSummary calculates CGPA, earned credits, and pending counts', () => {
  const summary = computeAcademicSummary(
    SEED_SEMESTERS,
    SEED_COURSES,
    SEED_ASSESSMENTS
  );
  assert.equal(summary.currentCgpa, 3.69);
  assert.equal(summary.latestGpa, 3.88);
  assert.equal(summary.totalCreditsEarned, 88);
  assert.equal(summary.activeCourseCount, 5);
  assert.equal(summary.pendingAssessmentCount, 4);
  assert.equal(summary.submittedOrGradedCount, 5);
});

test('filterCourses filters by semester and search query', () => {
  const currentOnly = filterCourses(SEED_COURSES, {
    query: '',
    semester: 'Current',
  });
  assert.equal(currentOnly.length, 5);

  const searchIms566 = filterCourses(SEED_COURSES, {
    query: 'IMS566',
    semester: 'All',
  });
  assert.equal(searchIms566.length, 1);
  assert.equal(searchIms566[0].code, 'IMS566');
});

test('filterAndSortAssessments filters by status and sorts by weight or due date', () => {
  const pendingByWeight = filterAndSortAssessments(SEED_ASSESSMENTS, {
    query: '',
    status: 'Pending',
    sortBy: 'weightPct',
  });
  assert.equal(pendingByWeight.length, 4);
  assert.equal(pendingByWeight[0].weightPct, 25);

  const gradedByDate = filterAndSortAssessments(SEED_ASSESSMENTS, {
    query: 'Quiz',
    status: 'Graded',
    sortBy: 'dueDate',
  });
  assert.equal(gradedByDate.length, 2);
});

test('filterResources filters by category, bookmark state, and query', () => {
  const bookmarkedNotes = filterResources(SEED_RESOURCES, {
    query: 'Chart.js',
    category: 'Lab Sheet',
    courseCode: 'IMS566',
    bookmarkedOnly: true,
  });
  assert.equal(bookmarkedNotes.length, 1);
  assert.equal(bookmarkedNotes[0].id, 'res-2');
});
