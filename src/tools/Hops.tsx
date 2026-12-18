import { useState } from 'react'
import { Practice, type Turn } from '../shared/Practice'
import { pick, range, shuffled } from '../shared/random'
import type { ToolProps } from '../shared/toolTypes'

function makeHops(mode: number) {
  const limit = mode ? 100 : 20
  return shuffled(range(2, mode ? 39 : 9).filter(n => n % 10)).slice(0, 5).map((amount, i) => {
    const low = pick(range(0, limit - amount))
    const sign = i % 2 ? '−' : '+'
    const [start, end] = sign === '+' ? [low, low + amount] : [low + amount, low]
    return { start, end, amount, sign, limit }
  })
}

function Line({ item, turn, t }: Pick<ToolProps, 't'> & { item: ReturnType<typeof makeHops>[number]; turn: Turn }) {
  const { start, end, sign, amount, limit } = item
  const [value, setValue] = useState(start)
  const left = Math.max(0, Math.min(value - 5, limit - 10))
  const change = value - start
  const tens = Math.floor(amount / 10) * 10
  return <>
    <h2>{t('hopTo')}</h2>
    <div className="equation">{start} {sign} {amount} = <b>{turn.solved ? value : '?'}</b></div>
    <div className="number-track" aria-label={t('hops')}>
      {range(left, left + 10).map(n => <span key={n} className={n === value ? 'here' : ''}>
        {n === value && <span aria-hidden="true">🐸</span>}{n}
      </span>)}
    </div>
    <output>{t('jumped')} {change > 0 ? '+' : ''}{change}</output>
    <div className="jump-buttons">
      {[-10, -1, 1, 10].map(step =>
        <button className="secondary-button" key={step} disabled={turn.solved || value + step < 0 || value + step > limit}
          onClick={() => { setValue(value + step); turn.retry() }}>
          {step > 0 ? '+' : '−'}{Math.abs(step)}
        </button>)}
    </div>
    {turn.hinting && <p className="help">
      {t(tens ? 'hopHint' : 'hopOnes')} {start} {sign} {tens ? `${tens} ${sign} ` : ''}{amount % 10} = ?
    </p>}
    {!turn.solved && <div className="check-row">
      <button className="secondary-button" onClick={() => { setValue(start); turn.retry() }}>↻ {t('reset')}</button>
      <button className="primary-button" onClick={() => turn.check(value === end)}>{t('check')}</button>
    </div>}
  </>
}

export default function Hops({t}: ToolProps) {
  return <Practice t={t} modes={['0 – 20', '0 – 100']} create={makeHops}>
    {(item, turn) => <Line item={item} turn={turn} t={t}/>}
  </Practice>
}
