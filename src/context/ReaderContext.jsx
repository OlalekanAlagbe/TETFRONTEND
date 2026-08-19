import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { useAuth } from './AuthContext'
import { TODAY, toDateKey } from '../data/appDate'

/**
 * Everything the app remembers about a signed-in reader: bookmarks, reading
 * history, plan enrolments, and preferences.
 *
 * This is context rather than page state because it's read and written from
 * opposite ends of the app — you bookmark from an article (Module 1) and
 * manage bookmarks from the account (Module 3), and history is recorded by
 * pages that have no idea the account section exists.
 *
 * mock: persisted to localStorage under the user's id. That means it survives a
 * reload, which makes bookmarking feel real, but it lives in one browser and
 * belongs to nobody. A real app would PUT each change to an API and this
 * context would be a cache of the server's answer.
 *
 * Everything empties when you log out, because the state is per-user: signing
 * in as someone else must never show you the last reader's bookmarks.
 */

const ReaderContext = createContext(null)

const EMPTY_STATE = {
  bookmarks: [], // { path, title, kindLabel, savedAt, collection, note }
  collections: ['Sermon prep', 'Read later'],
  history: [], // { path, title, kindLabel, readAt }
  enrolments: [], // { planSlug, currentDay, status, completedDays, enrolledAt }
  donations: [], // { id, amount, currency, fund, frequency, status, createdAt, nextChargeOn }
  preferences: {
    textSize: 'medium', // small | medium | large
    translation: 'ESV',
    topics: ['Suffering', 'Doctrine'],
    notifications: {
      dailyDevotional: true,
      weeklyDigest: true,
      commentReplies: true,
      newFromFollowed: false,
      transactional: true, // locked on — see NotificationsPage
    },
    historyTracking: true,
  },
}

export function ReaderProvider({ children }) {
  const { user } = useAuth()
  const storageKey = user ? `greatgod-reader-${user.id}` : null

  const [state, setState] = useState(EMPTY_STATE)

  // Load this reader's data whenever the signed-in user changes — including to
  // nobody, which resets to empty.
  useEffect(() => {
    if (!storageKey) {
      setState(EMPTY_STATE)
      return
    }
    const saved = localStorage.getItem(storageKey)
    setState(saved ? { ...EMPTY_STATE, ...JSON.parse(saved) } : seedFor(user))
  }, [storageKey, user])

  // Save on every change. Cheap here; a real app would debounce and send diffs.
  useEffect(() => {
    if (storageKey) localStorage.setItem(storageKey, JSON.stringify(state))
  }, [storageKey, state])

  // --- bookmarks ---------------------------------------------------------
  const isBookmarked = useCallback(
    (path) => state.bookmarks.some((bookmark) => bookmark.path === path),
    [state.bookmarks]
  )

  const toggleBookmark = useCallback((item) => {
    setState((current) => {
      const exists = current.bookmarks.some((bookmark) => bookmark.path === item.path)
      return {
        ...current,
        bookmarks: exists
          ? current.bookmarks.filter((bookmark) => bookmark.path !== item.path)
          : [
              {
                path: item.path,
                title: item.title,
                kindLabel: item.kindLabel,
                author: item.author,
                meta: item.meta,
                topic: item.topic,
                savedAt: new Date().toISOString(),
                collection: null,
                note: '',
              },
              ...current.bookmarks,
            ],
      }
    })
  }, [])

  const updateBookmark = useCallback((path, changes) => {
    setState((current) => ({
      ...current,
      bookmarks: current.bookmarks.map((bookmark) =>
        bookmark.path === path ? { ...bookmark, ...changes } : bookmark
      ),
    }))
  }, [])

  // --- history -----------------------------------------------------------
  const recordRead = useCallback((item) => {
    setState((current) => {
      if (!current.preferences.historyTracking) return current
      // One entry per item: re-reading updates the timestamp and moves it up,
      // rather than filling the list with the same article six times.
      const withoutItem = current.history.filter((entry) => entry.path !== item.path)
      return {
        ...current,
        history: [
          {
            path: item.path,
            title: item.title,
            kindLabel: item.kindLabel,
            author: item.author,
            meta: item.meta,
            readAt: new Date().toISOString(),
          },
          ...withoutItem,
        ].slice(0, 50),
      }
    })
  }, [])

  const clearHistory = useCallback(() => {
    setState((current) => ({ ...current, history: [] }))
  }, [])

  // --- reading plans ------------------------------------------------------
  const enrolmentFor = useCallback(
    (planSlug) => state.enrolments.find((enrolment) => enrolment.planSlug === planSlug),
    [state.enrolments]
  )

  const enrol = useCallback((planSlug) => {
    setState((current) =>
      current.enrolments.some((enrolment) => enrolment.planSlug === planSlug)
        ? current
        : {
            ...current,
            enrolments: [
              ...current.enrolments,
              {
                planSlug,
                currentDay: 1,
                completedDays: [],
                status: 'active',
                enrolledAt: toDateKey(TODAY),
              },
            ],
          }
    )
  }, [])

  const completeDay = useCallback((planSlug, day) => {
    setState((current) => ({
      ...current,
      enrolments: current.enrolments.map((enrolment) => {
        if (enrolment.planSlug !== planSlug) return enrolment
        const completedDays = [...new Set([...enrolment.completedDays, day])]
        return { ...enrolment, completedDays, currentDay: Math.max(enrolment.currentDay, day + 1) }
      }),
    }))
  }, [])

  const setEnrolmentStatus = useCallback((planSlug, status) => {
    setState((current) => ({
      ...current,
      enrolments: current.enrolments.map((enrolment) =>
        enrolment.planSlug === planSlug ? { ...enrolment, status } : enrolment
      ),
    }))
  }, [])

  const leavePlan = useCallback((planSlug) => {
    setState((current) => ({
      ...current,
      enrolments: current.enrolments.filter((enrolment) => enrolment.planSlug !== planSlug),
    }))
  }, [])

  // --- giving -------------------------------------------------------------
  // Written by the giving flow (Module 4), read by the account's giving page.
  const addDonation = useCallback((donation) => {
    setState((current) => ({ ...current, donations: [donation, ...current.donations] }))
  }, [])

  const updateDonation = useCallback((id, changes) => {
    setState((current) => ({
      ...current,
      donations: current.donations.map((donation) =>
        donation.id === id ? { ...donation, ...changes } : donation
      ),
    }))
  }, [])

  // --- preferences --------------------------------------------------------
  const updatePreferences = useCallback((changes) => {
    setState((current) => ({
      ...current,
      preferences: { ...current.preferences, ...changes },
    }))
  }, [])

  const addCollection = useCallback((name) => {
    setState((current) =>
      current.collections.includes(name)
        ? current
        : { ...current, collections: [...current.collections, name] }
    )
  }, [])

  const value = useMemo(
    () => ({
      ...state,
      isBookmarked,
      toggleBookmark,
      updateBookmark,
      recordRead,
      clearHistory,
      enrolmentFor,
      enrol,
      completeDay,
      setEnrolmentStatus,
      leavePlan,
      updatePreferences,
      addCollection,
      addDonation,
      updateDonation,
    }),
    [
      state, isBookmarked, toggleBookmark, updateBookmark, recordRead, clearHistory,
      enrolmentFor, enrol, completeDay, setEnrolmentStatus, leavePlan, updatePreferences,
      addCollection, addDonation, updateDonation,
    ]
  )

  return <ReaderContext.Provider value={value}>{children}</ReaderContext.Provider>
}

export function useReader() {
  const context = useContext(ReaderContext)
  if (!context) throw new Error('useReader must be used inside <ReaderProvider>')
  return context
}

/**
 * A first-time reader starts empty. Grace, the demo reader, starts with the
 * activity the design shows on her account screens — otherwise every account
 * screen opens in its empty state and there's nothing to review.
 */
function seedFor(user) {
  if (user?.email !== 'grace@example.com') return EMPTY_STATE

  return {
    ...EMPTY_STATE,
    bookmarks: [
      {
        path: '/articles/reading-job-without-rushing-to-answers',
        title: 'Reading Job Without Rushing to Answers',
        kindLabel: 'Suffering',
        author: 'david-chen',
        meta: '11 min read',
        topic: 'Suffering',
        savedAt: '2026-08-17T07:00:00',
        collection: 'Sermon prep',
        note: 'Use the "comfort that arrives too early" section for Sunday.',
      },
      {
        path: '/articles/the-slow-work-of-sanctification',
        title: 'The Slow Work of Sanctification',
        kindLabel: 'Doctrine',
        author: 'samuel-okoro',
        meta: '5 min read',
        topic: 'Doctrine',
        savedAt: '2026-08-15T19:20:00',
        collection: 'Read later',
        note: '',
      },
      {
        path: '/articles/why-the-resurrection-changes-how-we-grieve',
        title: 'Why the Resurrection Changes How We Grieve',
        kindLabel: 'Grief',
        author: 'rebecca-hall',
        meta: '7 min read',
        topic: 'Grief',
        savedAt: '2026-08-14T08:05:00',
        collection: null,
        note: '',
      },
    ],
    history: [
      {
        path: '/articles/reading-job-without-rushing-to-answers',
        title: 'Reading Job Without Rushing to Answers',
        kindLabel: 'Suffering',
        author: 'david-chen',
        meta: '11 min read',
        readAt: '2026-08-17T07:05:00',
      },
      {
        path: '/devotionals/2026-08-16',
        title: 'Mercy That Outruns Morning',
        kindLabel: 'Devotional',
        author: 'samuel-okoro',
        meta: '4 min read',
        readAt: '2026-08-16T06:40:00',
      },
      {
        path: '/sermons/the-servant-who-serves-first',
        title: 'The Servant Who Serves First',
        kindLabel: 'Sermon',
        author: 'samuel-okoro',
        meta: 'Mark: Servant King · 38 min',
        readAt: '2026-08-15T17:00:00',
      },
    ],
    enrolments: [
      {
        planSlug: 'advent-light-in-the-waiting',
        currentDay: 6,
        completedDays: [1, 2, 3, 4, 5],
        status: 'active',
        enrolledAt: '2026-08-12',
      },
      {
        // Behind schedule: enrolled 8 days ago, only 5 days done.
        planSlug: 'through-romans-in-30-days',
        currentDay: 6,
        completedDays: [1, 2, 3, 4, 5],
        status: 'active',
        enrolledAt: '2026-08-09',
      },
      {
        planSlug: 'a-week-in-the-psalms-of-lament',
        currentDay: 3,
        completedDays: [1, 2],
        status: 'paused',
        enrolledAt: '2026-07-28',
      },
    ],
    donations: [
      {
        id: 'd-seed-1',
        amount: 5000,
        currency: 'NGN',
        fund: 'general',
        frequency: 'monthly',
        method: 'card',
        status: 'active',
        createdAt: '2026-05-12T10:00:00',
        nextChargeOn: '2026-09-12',
        anonymous: false,
      },
      {
        id: 'd-seed-2',
        amount: 25000,
        currency: 'NGN',
        fund: 'translation',
        frequency: 'once',
        method: 'transfer',
        status: 'completed',
        createdAt: '2026-03-02T14:30:00',
        nextChargeOn: null,
        anonymous: true,
      },
    ],
  }
}
