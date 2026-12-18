import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { speak, type ToolProps } from './toolTypes'
import { BookFox } from './Art'

export type Turn = {
  solved: boolean
  hinting: boolean
  check: (correct: boolean) => void
  retry: () => void
}

type PracticeProps<T> = Pick<ToolProps, 't'> & {
  modes?: string[]
  create: (mode: number) => T[]
  children: (item: T, turn: Turn) => ReactNode
}

export function Practice<T>({ t, modes, create, children }: PracticeProps<T>) {
  const [mode, setMode] = useState(0)
  const [deck, setDeck] = useState(() => create(0))
  const [index, setIndex] = useState(0)
  const [state, setState] = useState<'ready' | 'wrong' | 'solved'>('ready')
  const [hint, setHint] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const nextButton = useRef<HTMLButtonElement>(null)
  const done = index === deck.length
  const solved = state === 'solved'
  const hinting = !solved && (hint || state === 'wrong')
  const turn: Turn = {
    solved, hinting,
    check: correct => setState(correct ? 'solved' : 'wrong'),
    retry: () => setState('ready'),
  }

  useLayoutEffect(() => {
    const heading = panel.current?.querySelector('h2')
    if (heading) {
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
    window.scrollTo(0, 0)
    return () => window.speechSynthesis?.cancel()
  }, [deck, index])

  useLayoutEffect(() => {
    if (solved) {
      nextButton.current?.focus({ preventScroll: true })
      nextButton.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [solved])

  function move(next: number) {
    setState('ready')
    setHint(false)
    setIndex(next)
  }

  function start(nextMode: number) {
    setMode(nextMode)
    setDeck(create(nextMode))
    move(0)
  }

  return <div className="practice" ref={panel}>
    <div className="round-header">
      <div className="progress">
        <span>{Math.min(index + 1, deck.length)} / {deck.length}</span>
        {deck.map((_, i) => <i key={i} className={i < index || (solved && i === index) ? 'filled' : ''} />)}
      </div>
      {modes && <div className="segmented" role="group" aria-label={t('mode')}>
        {modes.map((label, i) => <button key={label} aria-pressed={i === mode}
          className={i === mode ? 'selected' : ''} onClick={() => { if (i !== mode) start(i) }}>{label}</button>)}
      </div>}
    </div>
    {done ? <div className="celebrate">
      <BookFox compact />
      <h2>{t('roundDone')}</h2>
      <button className="primary-button" onClick={() => start(mode)}>↻ {t('again')}</button>
    </div> : <>
      <div className="exercise" key={`${mode}-${index}`}>{children(deck[index], turn)}</div>
      <div className="round-footer">
        <span role="status" className={state}>{solved ? '✓ ' + t('great') : state === 'wrong' ? '↻ ' + t('tryAgain') : ''}</span>
        {solved ? <button ref={nextButton} className="primary-button" onClick={() => move(index + 1)}>
          {index + 1 === deck.length ? t('finish') : t('next')} →
        </button> : <button className="secondary-button" aria-pressed={hinting} onClick={() => {
          turn.retry()
          setHint(!hinting)
        }}>{hinting ? t('hideHint') : t('hint')}</button>}
      </div>
    </>}
  </div>
}

export function Listen({ text, language, sound, t }: ToolProps & {text: string}) {
  const [failed, setFailed] = useState(false)
  if (!sound) return null
  return failed ? <span role="status">{t('noSpeech')}</span> :
    <button className="listen-button" onClick={() => setFailed(!speak(text, language, sound))}>🔊 {t('listen')}</button>
}

type ChoicesProps<T> = {
  items: readonly T[]
  correct: T
  turn: Turn
  render?: (item: T) => ReactNode
}

export function Choices<T extends string | number>({ items, correct, turn, render }: ChoicesProps<T>) {
  const [picked, setPicked] = useState<T | null>(null)
  return <div className="choices">
    {items.map(item => <button key={item} disabled={turn.solved}
      className={picked === item ? (item === correct ? 'right' : 'miss') : ''}
      onClick={() => { setPicked(item); turn.check(item === correct) }}>
      {render ? render(item) : item}
    </button>)}
  </div>
}
