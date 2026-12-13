import { useMemo } from 'react'

type SnowfallProps = {
  intensity?: 'light' | 'medium'
}

export function Snowfall({ intensity = 'medium' }: SnowfallProps) {
  const flakes = useMemo(
    () =>
      Array.from({ length: intensity === 'light' ? 28 : 46 }, (_, index) => ({
        id: index,
        left: (index * 37) % 100,
        delay: (index % 11) * -0.7,
        duration: 7 + (index % 8),
        size: 2 + (index % 4),
      })),
    [intensity],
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
          }}
        />
      ))}
    </div>
  )
}
