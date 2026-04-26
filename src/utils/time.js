export function clampInt(n, min, max) {
  const v = Number.isFinite(n) ? Math.trunc(n) : 0
  return Math.min(max, Math.max(min, v))
}

export function getCountdownParts(targetDate) {
  const now = Date.now()
  const target = targetDate.getTime()
  const diffMs = Math.max(0, target - now)

  const totalSeconds = Math.floor(diffMs / 1000)
  const days = Math.floor(totalSeconds / (60 * 60 * 24))
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60))
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60)
  const seconds = Math.floor(totalSeconds % 60)

  return { diffMs, days, hours, minutes, seconds }
}

