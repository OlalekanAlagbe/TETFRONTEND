import { Navigate, Route, Routes } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import ErrorState from './components/layout/ErrorState'
import RequireAuth from './components/layout/RequireAuth'
import StyleGuidePage from './features/styleguide/StyleGuidePage'

// Module 1 — public reading
import HomePage from './features/public/HomePage'
import ArticleListPage from './features/public/ArticleListPage'
import ArticlePage from './features/public/ArticlePage'
import DevotionalPage from './features/public/DevotionalPage'
import DevotionalArchivePage from './features/public/DevotionalArchivePage'
import AuthorPage from './features/public/AuthorPage'
import SearchPage from './features/public/SearchPage'
import ScriptureIndexPage from './features/public/ScriptureIndexPage'
import ScriptureChapterPage from './features/public/ScriptureChapterPage'
import SermonListPage from './features/public/SermonListPage'
import SermonPage from './features/public/SermonPage'
import PodcastListPage from './features/public/PodcastListPage'
import PodcastSeriesPage from './features/public/PodcastSeriesPage'
import PodcastEpisodePage from './features/public/PodcastEpisodePage'

// Module 2 — authentication
import LoginPage from './features/auth/LoginPage'
import RegisterPage from './features/auth/RegisterPage'
import TwoFactorPage from './features/auth/TwoFactorPage'
import ForgotPasswordPage from './features/auth/ForgotPasswordPage'
import ResetPasswordPage from './features/auth/ResetPasswordPage'
import VerifyEmailPage from './features/auth/VerifyEmailPage'

// Module 3 — reader account
import AccountLayout from './features/account/AccountLayout'
import AccountOverviewPage from './features/account/AccountOverviewPage'
import BookmarksPage from './features/account/BookmarksPage'
import ReadingHistoryPage from './features/account/ReadingHistoryPage'
import ReadingPlansPage from './features/account/ReadingPlansPage'
import ReadingPlanDayPage from './features/account/ReadingPlanDayPage'
import ProfilePage from './features/account/ProfilePage'
import ReadingPreferencesPage from './features/account/ReadingPreferencesPage'
import NotificationsPage from './features/account/NotificationsPage'
import DonationsPage from './features/account/DonationsPage'

// Module 4 — giving
import GivingPage from './features/giving/GivingPage'
import TransparencyPage from './features/giving/TransparencyPage'

// Module 5 — authoring
import AuthorLayout from './features/authoring/AuthorLayout'
import AuthorDashboardPage from './features/authoring/AuthorDashboardPage'
import EditorPage from './features/authoring/EditorPage'

// Module 6 — editorial
import EditorialLayout from './features/editorial/EditorialLayout'
import EditorialDashboardPage from './features/editorial/EditorialDashboardPage'
import ReviewQueuePage from './features/editorial/ReviewQueuePage'
import ReviewDetailPage from './features/editorial/ReviewDetailPage'
import EditorialCalendarPage from './features/editorial/EditorialCalendarPage'
import ContentListingPage from './features/editorial/ContentListingPage'

// Module 7 — moderation
import ModerationLayout from './features/moderation/ModerationLayout'
import ModerationQueuePage from './features/moderation/ModerationQueuePage'
import CommentDetailPage from './features/moderation/CommentDetailPage'
import ReportsQueuePage from './features/moderation/ReportsQueuePage'
import BansPage from './features/moderation/BansPage'
import RejectedRecordPage from './features/moderation/RejectedRecordPage'
import ModerationSettingsPage from './features/moderation/ModerationSettingsPage'

// Module 8 — administration
import AdminLayout from './features/admin/AdminLayout'
import AdminOverviewPage from './features/admin/AdminOverviewPage'
import UsersPage from './features/admin/UsersPage'
import UserDetailPage from './features/admin/UserDetailPage'
import AuditLogPage from './features/admin/AuditLogPage'
import SettingsPage from './features/admin/SettingsPage'

/**
 * Every route in the app, in one file.
 *
 * Two nesting rules do most of the work here:
 *
 *   - Children of <Route element={<PublicLayout />}> render inside that
 *     layout's <Outlet />, so the masthead, player bar, footer and every global
 *     state are declared once.
 *   - <RequireAuth /> also renders an <Outlet />, which is what lets one guard
 *     cover a whole group of routes rather than being repeated on each.
 *
 * Every module is now built; the placeholder component that stood in for
 * unbuilt routes has been deleted.
 */
export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        {/* Module 1 — public reading */}
        <Route index element={<HomePage />} />
        <Route path="articles" element={<ArticleListPage />} />
        <Route path="articles/:slug" element={<ArticlePage />} />

        {/* /devotionals is the archive; /devotionals/today and any date are one page. */}
        <Route path="devotionals" element={<DevotionalArchivePage />} />
        <Route path="devotionals/:date" element={<DevotionalPage />} />

        <Route path="sermons" element={<SermonListPage />} />
        <Route path="sermons/:slug" element={<SermonPage />} />

        <Route path="podcasts" element={<PodcastListPage />} />
        <Route path="podcasts/:seriesSlug" element={<PodcastSeriesPage />} />
        <Route path="podcasts/:seriesSlug/:episodeSlug" element={<PodcastEpisodePage />} />

        <Route path="scripture" element={<ScriptureIndexPage />} />
        <Route path="scripture/:book/:chapter" element={<ScriptureChapterPage />} />

        <Route path="search" element={<SearchPage />} />
        <Route path="authors/:slug" element={<AuthorPage />} />

        {/* Module 2 — authentication. Open to everyone, by definition. */}
        <Route path="login" element={<LoginPage />} />
        <Route path="login/two-factor" element={<TwoFactorPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
        <Route path="verify-email" element={<VerifyEmailPage />} />

        {/*
          Everything below needs a session. RequireAuth renders an <Outlet />,
          so these are children of it rather than siblings — that's what makes
          one guard cover a whole group.
        */}
        <Route element={<RequireAuth />}>
          {/* Module 3 — reader account. AccountLayout supplies the section nav
              and renders whichever child matched into its own <Outlet />. */}
          <Route path="account" element={<AccountLayout />}>
            <Route index element={<AccountOverviewPage />} />
            <Route path="bookmarks" element={<BookmarksPage />} />
            <Route path="history" element={<ReadingHistoryPage />} />
            <Route path="plans" element={<ReadingPlansPage />} />
            <Route path="plans/:planSlug/:day" element={<ReadingPlanDayPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="preferences" element={<ReadingPreferencesPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="donations" element={<DonationsPage />} />
          </Route>
        </Route>

        {/* Module 4 — giving. Deliberately NOT guarded: you can give as a guest. */}
        <Route path="give" element={<GivingPage />} />
        <Route path="give/transparency" element={<TransparencyPage />} />

        {/* Module 5 — authoring. "edit" is a static segment so it outranks the
            dynamic :status route — /write/edit/sub-1 can't be read as a status. */}
        <Route element={<RequireAuth roles={['contributor', 'editor', 'admin']} />}>
          <Route path="write" element={<AuthorLayout />}>
            <Route index element={<AuthorDashboardPage />} />
            <Route path="edit/:id" element={<EditorPage />} />
            <Route path=":status" element={<AuthorDashboardPage />} />
          </Route>
        </Route>

        {/* Module 6 — editorial */}
        <Route element={<RequireAuth roles={['editor', 'admin']} />}>
          <Route path="editorial" element={<EditorialLayout />}>
            <Route index element={<EditorialDashboardPage />} />
            <Route path="queue" element={<ReviewQueuePage />} />
            <Route path="review/:id" element={<ReviewDetailPage />} />
            <Route path="calendar" element={<EditorialCalendarPage />} />
            <Route path="content" element={<ContentListingPage />} />
          </Route>
        </Route>

        {/* Module 7 — moderation */}
        <Route element={<RequireAuth roles={['moderator', 'admin']} />}>
          <Route path="moderation" element={<ModerationLayout />}>
            <Route index element={<ModerationQueuePage />} />
            <Route path="comment/:id" element={<CommentDetailPage />} />
            <Route path="reports" element={<ReportsQueuePage />} />
            <Route path="bans" element={<BansPage />} />
            <Route path="rejected" element={<RejectedRecordPage />} />
            <Route path="settings" element={<ModerationSettingsPage />} />
          </Route>
        </Route>

        {/* Module 8 — administration */}
        <Route element={<RequireAuth roles={['admin']} />}>
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminOverviewPage />} />
            <Route path="users" element={<UsersPage />} />
            <Route path="users/:id" element={<UserDetailPage />} />
            <Route path="audit" element={<AuditLogPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Not a product screen: the component library, kept for reference. */}
        <Route path="styleguide" element={<StyleGuidePage />} />

        {/* A bare /devotional is a common mistype of the section name. */}
        <Route path="devotional" element={<Navigate to="/devotionals" replace />} />

        {/* GS-05. Module 9 revisits the rest of the global states. */}
        <Route path="*" element={<ErrorState code={404} />} />
      </Route>
    </Routes>
  )
}
