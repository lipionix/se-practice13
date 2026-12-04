import { describe, expect, it } from 'vitest'
import { ROOM_A101 } from './availability'
import { checkSlot } from './checker'

const open = { blocked: false }

describe('shared test cases T1-T8', () => {
  it('T1: valid free interval is available', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '60', ...open })).toEqual({
      available: true,
      reasonCode: 'AVAILABLE',
      message: 'Room A101 is available from 12:00 to 13:00.',
    })
  })

  it('T2: overlap with an existing booking is unavailable', () => {
    expect(checkSlot({ startTime: '10:30', durationMinutes: '60', ...open })).toEqual({
      available: false,
      reasonCode: 'OVERLAP',
      message: 'Overlaps an existing booking from 10:00 to 11:00.',
    })
  })

  it('T3: blocked room is unavailable', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '60', blocked: true })).toEqual({
      available: false,
      reasonCode: 'ROOM_BLOCKED',
      message: 'Room A101 is blocked.',
    })
  })

  it('T4: duration 0 is a validation error', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '0', ...open })).toMatchObject({
      available: false,
      reasonCode: 'INVALID_DURATION',
    })
  })

  it('T5: duration 121 is a validation error', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '121', ...open })).toMatchObject({
      available: false,
      reasonCode: 'INVALID_DURATION',
    })
  })

  it('T6: past start time is a validation error', () => {
    expect(checkSlot({ startTime: '08:00', durationMinutes: '30', ...open })).toEqual({
      available: false,
      reasonCode: 'PAST_START',
      message: 'Start time cannot be before the current time (09:00).',
    })
  })

  it('T7: adjacent non-overlapping interval is available', () => {
    expect(checkSlot({ startTime: '11:00', durationMinutes: '30', ...open })).toMatchObject({
      available: true,
      reasonCode: 'AVAILABLE',
    })
  })

  it('T8: repeated checks give the same results and leave bookings unchanged', () => {
    const before = JSON.stringify(ROOM_A101)
    const inputs = [
      { startTime: '12:00', durationMinutes: '60', ...open },
      { startTime: '10:30', durationMinutes: '60', ...open },
      { startTime: '12:00', durationMinutes: '60', blocked: true },
      { startTime: '12:00', durationMinutes: '0', ...open },
      { startTime: '12:00', durationMinutes: '121', ...open },
      { startTime: '08:00', durationMinutes: '30', ...open },
      { startTime: '11:00', durationMinutes: '30', ...open },
    ]
    const firstRun = inputs.map((input) => checkSlot(input))
    const secondRun = inputs.map((input) => checkSlot(input))
    expect(secondRun).toEqual(firstRun)
    expect(JSON.stringify(ROOM_A101)).toBe(before)
    expect(ROOM_A101.bookings).toEqual([{ start: 600, end: 660 }])
  })
})

describe('review fix R1', () => {
  it('a room blocked in its data is unavailable even when the form says open', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '60', ...open }, { ...ROOM_A101, blocked: true })).toMatchObject({
      available: false,
      reasonCode: 'ROOM_BLOCKED',
    })
  })
})

describe('duration boundary regression tests (Issue #1, Issue #2)', () => {
  it('duration 0 returns INVALID_DURATION with range guidance', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '0', ...open })).toEqual({
      available: false,
      reasonCode: 'INVALID_DURATION',
      message: 'Duration must be a whole number from 1 to 120 minutes.',
    })
  })

  it('duration 120 is accepted as the valid upper boundary', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '120', ...open })).toEqual({
      available: true,
      reasonCode: 'AVAILABLE',
      message: 'Room A101 is available from 12:00 to 14:00.',
    })
  })

  it('duration 121 returns a specific max-duration message and leaves mutable room bookings unchanged', () => {
    const mutableRoom = {
      ...ROOM_A101,
      bookings: ROOM_A101.bookings.map((b) => ({ ...b })),
    }
    const snapshot = structuredClone(mutableRoom)

    expect(checkSlot({ startTime: '12:00', durationMinutes: '121', ...open }, mutableRoom)).toEqual({
      available: false,
      reasonCode: 'INVALID_DURATION',
      message: 'Duration cannot exceed 120 minutes (entered 121 minutes).',
    })
    expect(mutableRoom).toEqual(snapshot)
  })

  it('oversized numeric duration avoids Infinity in the validation message', () => {
    const hugeDuration = '9'.repeat(309)
    expect(checkSlot({ startTime: '12:00', durationMinutes: hugeDuration, ...open })).toEqual({
      available: false,
      reasonCode: 'INVALID_DURATION',
      message: 'Duration cannot exceed 120 minutes.',
    })
  })

  it('non-integer duration above 120 still returns whole-number guidance', () => {
    expect(checkSlot({ startTime: '12:00', durationMinutes: '120.5', ...open })).toEqual({
      available: false,
      reasonCode: 'INVALID_DURATION',
      message: 'Duration must be a whole number from 1 to 120 minutes.',
    })
  })
})
