import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import { NetworkProvider } from './context/NetworkContext'
import { PlayerProvider } from './context/PlayerContext'
import { AuthProvider } from './context/AuthContext'
import { ReaderProvider } from './context/ReaderContext'
import { WorkflowProvider } from './context/WorkflowContext'
import { CommentsProvider } from './context/CommentsContext'
import { AdminProvider } from './context/AdminContext'
import './styles/index.css'

/**
 * Entry point.
 *
 * Eight providers is a lot of nesting, so the order is worth stating — it isn't
 * arbitrary, and three of the positions are load-bearing:
 *
 *   ThemeProvider    no dependencies
 *   NetworkProvider  useMockFetch reads it, so it must be above every page
 *   PlayerProvider   must be ABOVE the router, or navigating unmounts the
 *                    audio player and playback stops
 *   BrowserRouter
 *   AuthProvider     inside the router, so the login redirect can navigate
 *   ReaderProvider   inside Auth — reader state is per-user, and it reads the
 *                    signed-in user to know whose data to load
 *   WorkflowProvider shared by authoring (5) and editorial (6)
 *   CommentsProvider shared by the public thread (1) and moderation (7)
 *   AdminProvider    reads nothing above it; last by convention
 *
 * They're written out rather than composed into an <AppProviders> wrapper
 * because the nesting IS the dependency order, and hiding it in another file
 * would hide the three constraints above with it.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider>
      <NetworkProvider>
        <PlayerProvider>
          <BrowserRouter>
            <AuthProvider>
              <ReaderProvider>
                <WorkflowProvider>
                  <CommentsProvider>
                    <AdminProvider>
                      <App />
                    </AdminProvider>
                  </CommentsProvider>
                </WorkflowProvider>
              </ReaderProvider>
            </AuthProvider>
          </BrowserRouter>
        </PlayerProvider>
      </NetworkProvider>
    </ThemeProvider>
  </React.StrictMode>
)
