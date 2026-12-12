export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'

export interface TimeBlock {
  id: string
  day: DayOfWeek
  hour: number         // 7–21 inclusive (start of 1-hour slot)
  subject: string
  label: string
  colour: string       // hex or CSS colour string
}

export interface BlockFormValues {
  subject: string
  label: string
  colour: string
}

export const DAYS_OF_WEEK: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const DAY_LABELS: Record<DayOfWeek, string> = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday',
}
export const START_HOUR = 7
export const END_HOUR = 21   // last slot starts at 21:00
