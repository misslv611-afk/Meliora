export const zone = 'Asia/Kolkata'
export const starts = ['08:00', '13:00', '10:00', '14:00'] as const
export const durations = [60, 90, 120] as const

export function labDate(date = new Date()) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
}

export function slotTime(day: string, start: string) {
  return new Date(`${day}T${start}:00+05:30`)
}

export function validDay(day: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false
  const parsed = slotTime(day, '12:00')
  const horizon = labDate(new Date(Date.now() + 90 * 86_400_000))
  return Number.isFinite(parsed.getTime()) && labDate(parsed) === day && day >= labDate() && day <= horizon
}

export function slotAllows(start: string, length: number) {
  // 13:00 and 14:00 are adjacent starts. Keep their booking windows disjoint.
  return starts.some((item) => item === start) && durations.some((item) => item === length) && (start !== '13:00' || length === 60)
}

export function dateLabel(day: string, long = false) {
  return day ? new Intl.DateTimeFormat('en-GB', { timeZone: zone, day: 'numeric', month: long ? 'long' : 'short', year: 'numeric' }).format(slotTime(day, '12:00')) : '—'
}

export function endTime(start: string, minutes: number) {
  if (!start) return '—'
  const [hour, minute] = start.split(':').map(Number)
  const total = hour * 60 + minute + minutes
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export const durationLabel = (minutes: number) => `${minutes / 60} ${minutes === 60 ? 'hour' : 'hours'}`
