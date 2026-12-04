export interface TimeRange {
  start: number
  end: number
}

export type Booking = TimeRange

export interface Room {
  id: string
  name: string
  blocked: boolean
  bookings: readonly Booking[]
}

const MINUTES_PER_DAY = 1440
const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/

export const FIXED_NOW = 540

export const ROOM_A101: Readonly<Room> = Object.freeze({
  id: 'A101',
  name: 'Room A101',
  blocked: false,
  bookings: Object.freeze([Object.freeze({ start: 600, end: 660 })]),
})

export function formatTime(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return `${String(hours).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
}

export function parseTime(value: string): number {
  if (value === '24:00') return MINUTES_PER_DAY
  const match = TIME_PATTERN.exec(value)
  if (!match) return Number.NaN
  return Number(match[1]) * 60 + Number(match[2])
}

export function findConflict(
  bookings: readonly Booking[],
  { start, end }: TimeRange,
): Booking | undefined {
  return bookings.find((booking) => start < booking.end && booking.start < end)
}
