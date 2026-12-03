/**
 * Dirty Dozen Security Specification Verification Suite for CodeSphere Firestore Rules.
 * Documents the 12 adversarial payloads tested against firestore.rules.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  actorUid: string | null;
  emailVerified: boolean;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expectedOutcome: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_PAYLOADS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Profile Read',
    actorUid: null,
    emailVerified: false,
    operation: 'get',
    path: '/users/userA/private/profile',
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Cross-User Workspace Read',
    actorUid: 'userB',
    emailVerified: true,
    operation: 'get',
    path: '/users/userA/progress/workspace',
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Cross-User Project Completion Spoof',
    actorUid: 'userB',
    emailVerified: true,
    operation: 'update',
    path: '/users/userA/progress/workspace',
    payload: {
      uid: 'userA',
      completedProjectIds: ['proj_py_student_mgmt_30d'],
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Identity Spoofing on Own Path',
    actorUid: 'userB',
    emailVerified: true,
    operation: 'create',
    path: '/users/userB/progress/workspace',
    payload: {
      uid: 'userA',
      targetRole: 'Python',
      completedProjectIds: [],
      completedProjectDayKeys: [],
      completedRoadmapDayIds: [],
      completedWeeklyTaskIds: [],
      completedChecklistIds: [],
      solvedProblemIds: [],
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Unverified Email Write',
    actorUid: 'userA',
    emailVerified: false,
    operation: 'create',
    path: '/users/userA/private/profile',
    payload: {
      uid: 'userA',
      email: 'userA@example.com',
      name: 'User A',
      targetRole: 'Python',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Shadow Field Injection on Create',
    actorUid: 'userA',
    emailVerified: true,
    operation: 'create',
    path: '/users/userA/private/profile',
    payload: {
      uid: 'userA',
      email: 'userA@example.com',
      name: 'User A',
      targetRole: 'Python',
      isAdmin: true,
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Immutable UID Mutation on Update',
    actorUid: 'userA',
    emailVerified: true,
    operation: 'update',
    path: '/users/userA/progress/workspace',
    payload: {
      uid: 'userB',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Path Variable ID Poisoning',
    actorUid: 'userA',
    emailVerified: true,
    operation: 'create',
    path: '/users/userA/codingTracks/bad..id$hack',
    payload: {
      uid: 'userA',
      trackId: 'bad..id$hack',
      solvedIds: [],
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'String Size Exhaustion',
    actorUid: 'userA',
    emailVerified: true,
    operation: 'update',
    path: '/users/userA/progress/workspace',
    payload: {
      targetRole: 'P'.repeat(500),
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Array Element Type Poisoning',
    actorUid: 'userA',
    emailVerified: true,
    operation: 'update',
    path: '/users/userA/progress/workspace',
    payload: {
      completedProjectIds: [12345],
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Client Timestamp Forgery',
    actorUid: 'userA',
    emailVerified: true,
    operation: 'create',
    path: '/users/userA/codingTracks/python',
    payload: {
      uid: 'userA',
      trackId: 'python',
      solvedIds: [],
      createdAt: '2020-01-01T00:00:00Z',
      updatedAt: '2020-01-01T00:00:00Z',
    },
    expectedOutcome: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Cross-User List Query Scraping',
    actorUid: 'userB',
    emailVerified: true,
    operation: 'list',
    path: '/users/userA/quizResults',
    expectedOutcome: 'PERMISSION_DENIED',
  },
];
