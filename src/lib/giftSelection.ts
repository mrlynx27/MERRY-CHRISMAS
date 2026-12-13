import { surprises, type Surprise } from '../data/surprises'

export function selectSurprise(
  discoveredIds: string[],
  previousId?: string,
  random = Math.random,
): Surprise {
  const discovered = new Set(discoveredIds)
  let candidates = surprises.filter((surprise) => !discovered.has(surprise.id))

  if (candidates.length === 0) {
    candidates = surprises.filter((surprise) => surprise.id !== previousId)
  }

  if (candidates.length === 0) {
    return surprises[0]
  }

  return candidates[Math.floor(random() * candidates.length)]
}
