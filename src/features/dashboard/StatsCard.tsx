import styles from './dashboard.module.css'

interface StatsCardProps {
  icon: string
  label: string
  value: number | string
  accent?: string
  sublabel?: string
}

export function StatsCard({ icon, label, value, accent = 'var(--color-primary)', sublabel }: StatsCardProps) {
  return (
    <div className={styles.statsCard}>
      <div className={styles.statsIconWrap} style={{ background: `${accent}18` }}>
        <span className={styles.statsIcon}>{icon}</span>
      </div>
      <div className={styles.statsContent}>
        <span className={styles.statsValue} style={{ color: accent }}>{value}</span>
        <span className={styles.statsLabel}>{label}</span>
        {sublabel && <span className={styles.statsSublabel}>{sublabel}</span>}
      </div>
    </div>
  )
}
