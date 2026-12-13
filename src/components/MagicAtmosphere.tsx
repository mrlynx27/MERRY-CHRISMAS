import { useEffect, useMemo, useRef } from 'react'

export function MagicAtmosphere() {
  const atmosphereRef = useRef<HTMLDivElement>(null)
  const motes = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: (index * 47 + 11) % 100,
        top: (index * 61 + 7) % 100,
        size: 2 + (index % 4),
        delay: (index % 9) * -0.8,
        duration: 7 + (index % 6),
      })),
    [],
  )

  useEffect(() => {
    const element = atmosphereRef.current
    if (!element) return

    let frame = 0
    let x = 50
    let y = 50
    const update = () => {
      frame = 0
      element.style.setProperty('--magic-x', `${x}%`)
      element.style.setProperty('--magic-y', `${y}%`)
    }
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x = (event.clientX / window.innerWidth) * 100
      y = (event.clientY / window.innerHeight) * 100
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="magic-atmosphere" ref={atmosphereRef} aria-hidden="true">
      <span className="magic-atmosphere__glow" />
      {motes.map((mote) => (
        <span
          className="magic-atmosphere__mote"
          key={mote.id}
          style={{
            left: `${mote.left}%`,
            top: `${mote.top}%`,
            width: mote.size,
            height: mote.size,
            animationDelay: `${mote.delay}s`,
            animationDuration: `${mote.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
