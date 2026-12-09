/**
 * Phase 0: Dirty Dozen Adversarial Security Test Matrix for CareerToday Firestore Rules.
 * Run against Firebase Rules Unit Testing / Emulator when available.
 */
export interface DirtyDozenCase {
  id: number;
  name: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload: Record<string, unknown>;
}

export const DIRTY_DOZEN_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Shadow Field Injection on Job Create',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: {
      title: 'Chief Financial Officer',
      industry: 'Finance/Banking',
      level: 'Senior/Manager',
      location: 'TP.HCM',
      salary: 'Thỏa thuận',
      posted: 'Hôm nay',
      desc: 'Executive finance leadership opportunity.',
      isHot: true,
      authorUid: 'admin_uid',
      isVerified: true,
    },
  },
  {
    id: 2,
    name: 'Unverified Email Spoofing as Bootstrapped Admin',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { authEmail: 'careertoday.com@gmail.com', emailVerified: false },
  },
  {
    id: 3,
    name: 'Identity Spoofing on Job Author',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { authorUid: 'other_user_uid' },
  },
  {
    id: 4,
    name: 'Backdated CreatedAt Timestamp Attack',
    collection: 'news',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { createdAt: '2020-01-01T00:00:00.000Z' },
  },
  {
    id: 5,
    name: 'Oversized Description DoS (>15000 chars)',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { desc: 'x'.repeat(15001) },
  },
  {
    id: 6,
    name: 'Document ID Poisoning (>128 chars or invalid characters)',
    collection: 'jobs',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { docId: 'bad$id_' + 'a'.repeat(130) },
  },
  {
    id: 7,
    name: 'PII Leak Attempt on cvSubmissions List by Non-Admin',
    collection: 'cvSubmissions',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    payload: { auth: null },
  },
  {
    id: 8,
    name: 'PII Leak Attempt on jobOrders Get by Non-Admin',
    collection: 'jobOrders',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    payload: { authEmail: 'visitor@example.com' },
  },
  {
    id: 9,
    name: 'Intake Status Bypass on JobOrder Create',
    collection: 'jobOrders',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { status: 'closed' },
  },
  {
    id: 10,
    name: 'Self-Promotion to Admin Registry',
    collection: 'admins',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { email: 'attacker@example.com' },
  },
  {
    id: 11,
    name: 'Immutable CreatedAt Mutation on Job Update',
    collection: 'jobs',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { createdAt: '2021-01-01T00:00:00.000Z' },
  },
  {
    id: 12,
    name: 'Type Poisoning on Job Update (isHot as string)',
    collection: 'jobs',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { isHot: 'yes' },
  },
];
