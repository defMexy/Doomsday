import type { Side } from '../data/types'

const SHIELD = 'M1 1.5h10v4.6c0 3.9-2.6 6.4-5 7.4-2.4-1-5-3.5-5-7.4z'
const LEFT_HALF = 'M1 1.5h5v12c-2.4-1-5-3.5-5-7.4z'

/**
 * Heraldic heater shield: hero = brass field, antihero = parted brass and void, villain = ember field.
 * Decorative; always pair it with the side's name in text.
 */
export function SideMark({ side, className }: { side: Side; className?: string }) {
  return (
    <svg viewBox="0 0 12 15" className={className} aria-hidden="true" focusable="false">
      {side === 'hero' && <path d={SHIELD} fill="var(--color-brass)" stroke="var(--color-brass)" strokeWidth="1" strokeLinejoin="round" />}
      {side === 'antihero' && (
        <>
          <path d={LEFT_HALF} fill="var(--color-brass)" />
          <path d={SHIELD} fill="none" stroke="var(--color-brass)" strokeWidth="1" strokeLinejoin="round" />
        </>
      )}
      {side === 'villain' && <path d={SHIELD} fill="var(--color-ember)" stroke="var(--color-ember)" strokeWidth="1" strokeLinejoin="round" />}
    </svg>
  )
}
