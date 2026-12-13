export type Countdown = {
  days: number
  hours: number
  minutes: number
  seconds: number
  isChristmasDay: boolean
}

export function getNextChristmas(now = new Date()) {
  const year = now.getFullYear()
  const christmas = new Date(year, 11, 25, 0, 0, 0, 0)

  if (now >= new Date(year, 11, 26, 0, 0, 0, 0)) {
    return new Date(year + 1, 11, 25, 0, 0, 0, 0)
  }

  return christmas
}

export function getCountdown(now = new Date()): Countdown {
  const christmas = getNextChristmas(now)
  const isChristmasDay =
    now.getMonth() === 11 &&
    now.getDate() === 25 &&
    now.getFullYear() === christmas.getFullYear()

  if (isChristmasDay) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isChristmasDay: true }
  }

  const difference = Math.max(0, christmas.getTime() - now.getTime())
  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
    isChristmasDay: false,
  }
}
