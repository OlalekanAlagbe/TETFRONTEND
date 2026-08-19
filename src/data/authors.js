/**
 * The people of GreatGod.
 *
 * Same names and roles as the design canvases, so "David Chen" is the same
 * person on the homepage, on his article, in the editorial queue (Module 6) and
 * in user admin (Module 8). Every other fixture references authors by `slug`
 * rather than repeating a name, so there is exactly one place to correct a
 * spelling.
 *
 * `status` drives the author-page states from SCR-PUB-06:
 *   'active'   — normal
 *   'guest'    — one-time contribution, no GreatGod account
 *   'inactive' — no longer writing; existing work stays readable
 */
export const authors = [
  {
    slug: 'samuel-okoro',
    name: 'Samuel Okoro',
    role: 'Pastor, Grace Covenant Church',
    bio: 'Writes on suffering, prayer, and the ordinary means of grace.',
    status: 'active',
  },
  {
    slug: 'rebecca-hall',
    name: 'Rebecca Hall',
    role: 'Editor',
    bio: 'Writes on suffering, prayer, and the ordinary means of grace.',
    status: 'active',
  },
  {
    slug: 'david-chen',
    name: 'David Chen',
    role: 'Contributor',
    bio: 'Writes on the wisdom literature and the long shape of Christian patience.',
    status: 'active',
  },
  {
    slug: 'blessing-eze',
    name: 'Blessing Eze',
    role: 'Contributor',
    bio: 'Hospital chaplain. Writes where doctrine meets the bedside.',
    status: 'active',
  },
  {
    slug: 'ngozi-umeh',
    name: 'Ngozi Umeh',
    role: 'Contributor',
    bio: 'Writes on prayer, ordinary faithfulness, and the life of the local church.',
    status: 'active',
  },
  {
    slug: 'ruth-okafor',
    name: 'Ruth Okafor',
    role: 'Contributor',
    bio: 'Writes on suffering, prayer, and the ordinary means of grace.',
    status: 'active', // has no published work yet — the empty author page state
  },
  {
    slug: 'tunde-bakare',
    name: 'Tunde Bakare',
    role: 'Contributor',
    bio: '',
    status: 'inactive',
  },
  {
    slug: 'john-watanabe',
    name: 'John Watanabe',
    role: 'One-time contribution, no GreatGod account',
    bio: '',
    status: 'guest',
  },
]

export function getAuthor(slug) {
  return authors.find((author) => author.slug === slug)
}

/** Authors are referenced by slug everywhere; this is the lookup for display. */
export function authorName(slug) {
  return getAuthor(slug)?.name ?? 'Unknown'
}
