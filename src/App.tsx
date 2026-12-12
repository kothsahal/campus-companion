import { useState } from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { TaskProvider } from './contexts/TaskContext'
import { NoteProvider } from './contexts/NoteContext'
import { TimetableProvider } from './contexts/TimetableContext'
import { Sidebar } from './components/Sidebar'
import type { View } from './components/Sidebar'
import { useLocalStorageSeed } from './hooks/useLocalStorageSeed'

// Feature views — lazy-ish imports (direct for MVP)
import { Dashboard }         from './features/dashboard/Dashboard'
import { AssignmentTracker } from './features/assignments/AssignmentTracker'
import { TimetablePlanner }  from './features/timetable/TimetablePlanner'
import { NotesView }         from './features/notes/NotesView'
import { AIAssistant }       from './features/assistant/AIAssistant'

import styles from './App.module.css'

function AppContent() {
  useLocalStorageSeed()

  const [currentView, setCurrentView] = useState<View>('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':   return <Dashboard   onNavigate={setCurrentView} />
      case 'assignments': return <AssignmentTracker />
      case 'timetable':   return <TimetablePlanner />
      case 'notes':       return <NotesView />
      case 'assistant':   return <AIAssistant />
      default:            return <Dashboard   onNavigate={setCurrentView} />
    }
  }

  return (
    <div className={styles.appShell}>
      {/* Mobile top bar */}
      <header className={styles.topBar}>
        <button
          className={styles.hamburger}
          onClick={() => setSidebarOpen(o => !o)}
          aria-label="Toggle navigation"
          aria-expanded={sidebarOpen}
        >
          <span />
          <span />
          <span />
        </button>
        <div className={styles.topBarBrand}>
          <span>🎓</span>
          <span>Campus Companion</span>
        </div>
      </header>

      <Sidebar
        activeView={currentView}
        onNavigate={setCurrentView}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(o => !o)}
      />

      <main className={styles.main}>
        <div className={styles.viewContainer}>
          {renderView()}
        </div>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <TaskProvider>
        <NoteProvider>
          <TimetableProvider>
            <AppContent />
          </TimetableProvider>
        </NoteProvider>
      </TaskProvider>
    </ThemeProvider>
  )
}
