// Doomsday character codex: a static loading screen, then every champion's information.
// Plain on purpose: no animation, standard system font.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { characterById, characters } from './data/characters'
import { SIDE_LABEL, TEAM_LABEL } from './data/teams'
import { STAT_KEYS, STAT_LABELS, type Character } from './data/types'
import { displayName } from './lib/names'
import { SideMark } from './ui/SideMark'

export function App() {
  const [entered, setEntered] = useState(false)
  return entered ? <Codex /> : <LoadingScreen onEnter={() => setEntered(true)} />
}

/** Static start screen: shows "Loading…" until the page has fully loaded, then an Enter button. */
function LoadingScreen({ onEnter }: { onEnter: () => void }) {
  const [loaded, setLoaded] = useState(() => document.readyState === 'complete')
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (loaded) return
    const done = () => setLoaded(true)
    window.addEventListener('load', done, { once: true })
    return () => window.removeEventListener('load', done)
  }, [loaded])

  useEffect(() => {
    if (loaded) buttonRef.current?.focus()
  }, [loaded])

  return (
    <main className="fixed inset-0 flex flex-col items-center justify-center gap-6 bg-night px-6 text-center text-parchment">
      <h1 className="text-[clamp(2.4rem,7vw,3.6rem)] font-semibold leading-none">Doomsday</h1>
      <p className="max-w-[40ch] text-iron">A codex of every champion who stands against Doom.</p>
      <p role="status" className="text-sm text-iron">
        {loaded ? `Ready: ${characters.length} champions loaded.` : 'Loading…'}
      </p>
      <button
        ref={buttonRef}
        type="button"
        onClick={onEnter}
        disabled={!loaded}
        className="rounded-[3px] border border-brass bg-cloak px-6 py-2.5 text-parchment hover:bg-cloak-2 disabled:opacity-40"
      >
        Enter
      </button>
    </main>
  )
}

function Codex() {
  const [id, setId] = useState(characters[0].id)
  const character = characterById.get(id) ?? characters[0]
  const infoRef = useRef<HTMLElement>(null)

  const choose = (next: string) => {
    setId(next)
    // on narrow screens the info sits below the list: bring it into view
    if (window.matchMedia('(max-width: 767px)').matches) infoRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="fixed inset-0 overflow-y-auto overscroll-contain bg-night text-parchment">
      <div className="mx-auto max-w-[1120px] px-5 pt-[calc(28px+env(safe-area-inset-top))] pb-16 sm:px-8">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-brass-dim/50 pb-6">
          <div>
            <h1 className="text-[clamp(2rem,4.5vw,2.8rem)] font-semibold leading-none">Doomsday</h1>
            <p className="mt-3 max-w-[60ch] leading-relaxed text-iron">
              A codex of every champion who stands against Doom. Choose one to read their dossier.
            </p>
          </div>
          <p className="text-sm text-iron-dim">{characters.length} champions</p>
        </header>

        <div className="mt-8 grid gap-8 md:grid-cols-[minmax(240px,300px)_1fr] md:gap-12">
          <nav aria-label="Champions" className="md:sticky md:top-6 md:self-start">
            <ul className="grid gap-px overflow-hidden rounded-[3px] border border-brass-dim/40 bg-brass-dim/25 md:max-h-[calc(100svh-180px)] md:overflow-y-auto">
              {characters.map((c) => {
                const active = c.id === id
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => choose(c.id)}
                      aria-current={active ? 'true' : undefined}
                      className={`flex w-full items-center gap-3 px-4 py-2.5 text-left ${active ? 'bg-cloak' : 'bg-night-2 hover:bg-cloak/60'}`}
                    >
                      <SideMark side={c.side} className="h-[15px] w-3 shrink-0" />
                      <span className="min-w-0">
                        <span className={`block truncate font-medium ${active ? 'text-parchment' : 'text-parchment/85'}`}>{displayName(c)}</span>
                        <span className="block truncate text-sm text-iron">{c.actor}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          <main ref={infoRef} className="scroll-mt-6">
            <Info key={character.id} character={character} />
          </main>
        </div>
      </div>
    </div>
  )
}

function Info({ character: c }: { character: Character }) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  // keyboard users land on the new champion's name after choosing one (not on first load)
  useEffect(() => {
    if (document.activeElement?.closest('nav')) headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <article aria-labelledby={`proto-${c.id}`}>
      <p className="flex flex-wrap items-center gap-x-2 text-[0.95rem] text-iron">
        <SideMark side={c.side} className="h-[15px] w-3" />
        <span>{SIDE_LABEL[c.side]}</span>
        <span aria-hidden="true" className="text-brass-dim">
          /
        </span>
        <span>{c.teams.map((t) => TEAM_LABEL[t]).join(', ')}</span>
      </p>
      <h2 id={`proto-${c.id}`} ref={headingRef} tabIndex={-1} className="mt-2 text-[clamp(2rem,5vw,3rem)] font-semibold leading-tight outline-none">
        {displayName(c)}
      </h2>
      <p className="mt-1 text-iron">{c.alias && c.alias !== c.name ? `${c.name}, played by ${c.actor}` : `Played by ${c.actor}`}</p>
      <p className="mt-4 max-w-[60ch] text-[1.1rem] italic leading-snug text-parchment/90">{c.tagline}</p>

      <Block title="Dossier">
        <p className="max-w-[66ch] leading-relaxed text-parchment/90">{c.bio}</p>
        <p className="mt-3 max-w-[66ch] leading-relaxed text-iron">{c.status}</p>
      </Block>

      <Block title="Powers">
        <dl className="grid max-w-[520px] gap-2.5">
          {STAT_KEYS.map((k) => (
            <div key={k} className="grid grid-cols-[minmax(130px,auto)_1fr_2ch] items-center gap-3">
              <dt className="text-[0.95rem] text-iron">{STAT_LABELS[k]}</dt>
              <dd className="h-1.5 overflow-hidden rounded-full bg-cloak" aria-hidden="true">
                <span className="block h-full rounded-full bg-eldritch/80" style={{ width: `${c.stats[k] * 10}%` }} />
              </dd>
              <dd className="text-right tabular-nums text-parchment/90">
                {c.stats[k]}
                <span className="sr-only"> out of 10</span>
              </dd>
            </div>
          ))}
        </dl>
        <ul className="mt-5 flex flex-wrap gap-2">
          {c.abilities.map((a) => (
            <li key={a} className="rounded-[3px] border border-brass-dim/60 px-2.5 py-1 text-[0.92rem] text-parchment/85">
              {a}
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Quote">
        <figure className="max-w-[60ch] border-l-2 border-brass pl-4">
          <blockquote className="text-[1.1rem] italic leading-snug text-parchment">“{c.quote.text}”</blockquote>
          <figcaption className="mt-2 text-[0.92rem] text-iron">{c.quote.source}</figcaption>
        </figure>
      </Block>
    </article>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9 border-t border-brass-dim/30 pt-6">
      <h3 className="mb-4 text-xl font-semibold text-brass">{title}</h3>
      {children}
    </section>
  )
}
