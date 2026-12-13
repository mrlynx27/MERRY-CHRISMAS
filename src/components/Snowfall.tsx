import { useMemo } from 'react'
import type { CSSProperties } from 'react'

type SnowfallProps = {
  intensity?: 'light' | 'medium'
}

export function Snowfall({ intensity = 'medium' }: SnowfallProps) {
  const selectedIntensity =
    document.documentElement.dataset.snow === 'light' ? 'light' : intensity
  const flakes = useMemo(
    () =>
      Array.from({ length: selectedIntensity === 'light' ? 28 : 46 }, (_, index) => ({
        id: index,
        left: (index * 37) % 100,
        delay: (index % 11) * -0.7,
        duration: 7 + (index % 9) + (index % 3) * 0.45,
        size: 2 + (index % 5),
        opacity: 0.36 + (index % 6) * 0.1,
        drift: 10 + (index % 7) * 4,
      })),
    [selectedIntensity],
  )

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: `${flake.left}%`,
            animationDelay: `${flake.delay}s`,
            animationDuration: `${flake.duration}s`,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            '--snow-drift': `${flake.drift}px`,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}
