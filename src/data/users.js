/**
 * The accounts you can log into.
 *
 * ⚠ mock: these are plaintext passwords in a file that ships to the browser.
 * That is only acceptable because there is no real account, no real data and no
 * real server behind any of it. A real app never sees a password in the client:
 * the browser POSTs it to an API, the server compares it against an Argon2/
 * bcrypt hash, and returns a session token. Nothing in this file would survive
 * into production.
 *
 * The set is chosen to cover the log-in states the design calls for — verified,
 * unverified, locked — and the roles Modules 5–8 will need.
 *
 * roles: reader | contributor | editor | moderator | admin
 */
export const users = [
  {
    id: 'u1',
    name: 'Grace Adeyemi',
    email: 'grace@example.com',
    password: 'Reader2026!',
    role: 'reader',
    verified: true,
    twoFactorEnabled: false,
    locked: false,
    authorSlug: null,
  },
  {
    id: 'u2',
    name: 'David Chen',
    email: 'david@greatgod.org',
    password: 'Writer2026!',
    role: 'contributor',
    verified: true,
    twoFactorEnabled: false,
    locked: false,
    authorSlug: 'david-chen', // links the account to their published work
  },
  {
    id: 'u3',
    name: 'Rebecca Hall',
    email: 'rebecca@greatgod.org',
    password: 'Editor2026!',
    role: 'editor',
    verified: true,
    twoFactorEnabled: true, // the only account that hits the 2FA challenge
    locked: false,
    authorSlug: 'rebecca-hall',
  },
  {
    id: 'u4',
    name: 'Ngozi Umeh',
    email: 'ngozi@greatgod.org',
    password: 'Moderator2026!',
    role: 'moderator',
    verified: true,
    twoFactorEnabled: false,
    locked: false,
    authorSlug: 'ngozi-umeh',
  },
  {
    id: 'u5',
    name: 'Samuel Okoro',
    email: 'samuel@greatgod.org',
    password: 'Admin2026!',
    role: 'admin',
    verified: true,
    twoFactorEnabled: false,
    locked: false,
    authorSlug: 'samuel-okoro',
  },
  {
    id: 'u6',
    name: 'Chidinma Abara',
    email: 'chidinma@example.com',
    password: 'Reader2026!',
    role: 'reader',
    verified: false, // registered but never clicked the verification link
    twoFactorEnabled: false,
    locked: false,
    authorSlug: null,
  },
  {
    id: 'u7',
    name: 'Emeka Obi',
    email: 'emeka@example.com',
    password: 'Reader2026!',
    role: 'reader',
    verified: true,
    twoFactorEnabled: false,
    locked: true, // already locked out, to demo the state without failing 5 logins
    authorSlug: null,
  },
]

/**
 * Shown on the login screen. A prototype nobody can log into is a prototype
 * nobody can review — but it's labelled as demo-only so it can't be mistaken
 * for something that belongs in a shipped product.
 */
export const demoAccounts = [
  { label: 'Reader', email: 'grace@example.com', password: 'Reader2026!' },
  { label: 'Contributor', email: 'david@greatgod.org', password: 'Writer2026!' },
  { label: 'Editor (2FA)', email: 'rebecca@greatgod.org', password: 'Editor2026!' },
  { label: 'Moderator', email: 'ngozi@greatgod.org', password: 'Moderator2026!' },
  { label: 'Admin', email: 'samuel@greatgod.org', password: 'Admin2026!' },
  { label: 'Unverified', email: 'chidinma@example.com', password: 'Reader2026!' },
  { label: 'Locked out', email: 'emeka@example.com', password: 'Reader2026!' },
]

export function findUserByEmail(email) {
  return users.find((user) => user.email.toLowerCase() === email.trim().toLowerCase())
}

/** Role labels for display — used by the account menu and by Module 8. */
export const roleLabels = {
  reader: 'Reader',
  contributor: 'Contributor',
  editor: 'Editor',
  moderator: 'Moderator',
  admin: 'Administrator',
}

/**
 * The 6-digit code the 2FA challenge accepts.
 *
 * mock: a real authenticator generates a TOTP from a shared secret and the
 * current 30-second window; the server recomputes it. Here it's a constant so
 * the flow is demonstrable without an authenticator app.
 */
export const MOCK_TOTP_CODE = '123456'

/** Backup codes, issued at enrolment. Each is single-use in a real system. */
export const MOCK_BACKUP_CODES = [
  '4K2M-9XQ1', '7BV3-2LTP', 'Z8N5-QW4R', '3HJ6-8FDC', 'M9P2-5RKX',
  'T4L7-1BNV', '6QZ8-3MWY', 'C5R9-7JHT', 'W2X4-6PLK', 'N8D3-4VGB',
]
