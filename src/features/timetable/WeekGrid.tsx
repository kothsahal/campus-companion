import React from 'react'
import { DAYS_OF_WEEK, DAY_LABELS, START_HOUR, END_HOUR } from '../../types/timetable'
import type { TimeBlock as TimeBlockType, DayOfWeek } from '../../types/timetable'
import { TimeBlock } from './TimeBlock'
import styles from './timetable.module.css'

interface WeekGridProps {
  blocks: TimeBlockType[]
  onSlotClick:  (day: DayOfWeek, hour: number) => void
  onBlockClick: (block: TimeBlockType) => void
}

function formatHour(h: number): string {
  return `${String(h).padStart(2, '0')}:00`
}

export function WeekGrid({ blocks, onSlotClick, onBlockClick }: WeekGridProps) {
  const hours = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i)

  const blockMap = new Map<string, TimeBlockType>()
  for (const b of blocks) {
    blockMap.set(`${b.day}-${b.hour}`, b)
  }

  return (
    <div className={styles.gridWrapper}>
      <div className={styles.grid} style={{ gridTemplateColumns: `56px repeat(7, 1fr)` }}>
        {/* Corner cell */}
        <div className={styles.cornerCell} />

        {/* Day headers */}
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className={styles.dayHeader}>
            <span className={styles.dayFull}>{DAY_LABELS[day]}</span>
            <span className={styles.dayShort}>{day}</span>
          </div>
        ))}

        {/* Time rows */}
        {hours.map(hour => (
          <React.Fragment key={hour}>
            {/* Time label */}
            <div className={styles.timeLabel}>{formatHour(hour)}</div>

            {/* Day cells */}
            {DAYS_OF_WEEK.map(day => {
              const block = blockMap.get(`${day}-${hour}`)
              return (
                <div
                  key={`${day}-${hour}`}
                  className={[styles.cell, block ? styles.cellFilled : styles.cellEmpty].join(' ')}
                  onClick={() => !block && onSlotClick(day, hour)}
                  title={block ? undefined : `Add block: ${DAY_LABELS[day]} ${formatHour(hour)}`}
                >
                  {block ? (
                    <TimeBlock block={block} onClick={onBlockClick} />
                  ) : (
                    <span className={styles.addHint}>+</span>
                  )}
                </div>
              )
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
