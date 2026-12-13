export function getAdventAvailability(now = new Date()) {
  if (now.getMonth() !== 11) {
    return { isAdvent: false, availableDays: 0 }
  }

  return {
    isAdvent: true,
    availableDays: Math.min(24, Math.max(0, now.getDate())),
  }
}
