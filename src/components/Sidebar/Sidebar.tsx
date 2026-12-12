import { useTheme } from '../../contexts/ThemeContext'
import { resetToSampleData } from '../../hooks/useLocalStorageSeed'
import styles from './Sidebar.module.css'

export type View = 'dashboard' | 'assignments' | 'timetable' | 'notes' | 'assistant'

interface NavItem {
  id: View
  label: string
  icon: string
  description: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',   label: 'Dashboard',   icon: '🏠', description: 'Overview & upcoming tasks' },
  { id: 'assignments', label: 'Assignments',  icon: '📋', description: 'Task & homework tracker' },
  { id: 'timetable',   label: 'Timetable',    icon: '📅', description: 'Weekly study planner' },
  { id: 'notes',       label: 'Notes',        icon: '📝', description: 'Academic notes & resources' },
  { id: 'assistant',   label: 'AI Assistant', icon: '🤖', description: 'Campus AI helper' },
]

interface SidebarProps {
  activeView: View
  onNavigate: (view: View) => void
  isOpen: boolean
  onToggle: () => void
}

export function Sidebar({ activeView, onNavigate, isOpen, onToggle }: SidebarProps) {
  const { theme, toggleTheme } = useTheme()

  const handleNav = (view: View) => {
    onNavigate(view)
    // Close drawer on mobile after navigation
    if (window.innerWidth < 768) {
      onToggle()
    }
  }

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={onToggle}
          aria-hidden="true"
        />
      )}

      <aside className={[styles.sidebar, isOpen ? styles.open : ''].filter(Boolean).join(' ')}>
        {/* Logo / Brand */}
        <div className={styles.brand}>
          <div className={styles.brandIcon}>🎓</div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Campus</span>
            <span className={styles.brandTagline}>Companion</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {NAV_ITEMS.map(item => (
              <li key={item.id}>
                <button
                  className={[styles.navItem, activeView === item.id ? styles.active : ''].filter(Boolean).join(' ')}
                  onClick={() => handleNav(item.id)}
                  aria-current={activeView === item.id ? 'page' : undefined}
                  title={item.description}
                >
                  <span className={styles.navIcon}>{item.icon}</span>
                  <span className={styles.navLabel}>{item.label}</span>
                  {activeView === item.id && <span className={styles.activeIndicator} />}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className={styles.footer}>
          <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <span>{theme === 'light' ? '🌙' : '☀️'}</span>
            <span className={styles.themeLabel}>{theme === 'light' ? 'Dark mode' : 'Light mode'}</span>
          </button>

          {/* Hidden developer reset utility (Req 8.6) */}
          <button
            className={styles.resetLink}
            onClick={() => { if (confirm('Reset all data to sample data? This cannot be undone.')) resetToSampleData() }}
            title="Developer utility: reset to sample data"
          >
            Reset demo data
          </button>
        </div>
      </aside>
    </>
  )
}
