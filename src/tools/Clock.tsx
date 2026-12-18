import { useState } from 'react'
import { Choices, Practice, type Turn } from '../shared/Practice'
import { choices, pick, range, shuffled } from '../shared/random'
import type { ToolProps } from '../shared/toolTypes'

function wrap(minutes: number) { return (minutes + 720) % 720 }

function digital(minutes: number) {
  return `${Math.floor(minutes / 60) || 12}:${String(minutes % 60).padStart(2, '0')}`
}

function makeTimes(mode: number) {
  const hours = shuffled(range(0, 11))
  return [0, 30, ...shuffled([15, 45]), pick([5, 10, 20, 25, 35, 40, 50, 55])].map((minutes, i) => {
    const time = hours[i] * 60 + minutes
    const options = choices(time, [-60, 60, 15, -15, 30].map(delta => wrap(time + delta))).map(digital)
    const start = wrap(time + pick([-60, 60, 120]) - minutes)
    return { time, start, options, setting: mode === 1 }
  })
}

function Dial({ time, hint, t }: { time: number; hint: boolean; t: ToolProps['t'] }) {
  const hour = Math.floor(time / 60) || 12
  const mark = (time % 60) / 5 || 12
  return <svg className="dial" viewBox="-132 -132 264 264" role="img"
    aria-label={`${t('shortHand')} ${hour}, ${t('longHand')} ${mark}`}>
    <circle r="107" fill="#fffaf0" stroke="#a994ed" strokeWidth="8"/>
    {range(0,59).map(i => <path key={i} transform={`rotate(${i*6})`} d={i%5 ? 'M0 -99v3' : 'M0 -99v7'}
      stroke={i%5 ? '#bca9de' : '#534768'} strokeWidth={i%5 ? 1.6 : 3} strokeLinecap="round" />)}
    {range(1,12).map(n => <g key={n} textAnchor="middle" dominantBaseline="central"
      transform={`rotate(${n*30})`} fontWeight="900">
      <text y="-78" transform={`rotate(${-n*30} 0 -78)`} fontSize="19" fill="#3d3256">{n}</text>
      {hint && <text y="-121" transform={`rotate(${-n*30} 0 -121)`} fontSize="14" fill="#b3443f">{n===12?'00':n*5}</text>}
    </g>)}
    <g strokeLinecap="round">
      <path d="M0 4V-42" transform={`rotate(${time / 2})`} stroke="#6041ae" strokeWidth="10"/>
      <path d="M0 8V-62" transform={`rotate(${(time % 60) * 6})`} stroke="#e26351" strokeWidth="5"/>
    </g>
    <circle r="7" fill="#43385f"/><circle r="3" fill="#fff"/>
  </svg>
}

function TimeBoard({ item, turn, t }: Pick<ToolProps, 't'> & {item: ReturnType<typeof makeTimes>[number]; turn: Turn}) {
  const { time, start, setting, options } = item
  const [value, setValue] = useState(start)
  return <>
    <h2>{setting ? `${t('setClock')} ${digital(time)}` : t('readClock')}</h2>
    <Dial time={setting ? value : time} hint={turn.hinting} t={t} />
    {turn.hinting && <p className="help">{t('clockHint')}</p>}
    {setting ? <>
      <div className="jump-buttons">
        {[-60, -5, 5, 60].map(step =>
          <button key={step} className="secondary-button" disabled={turn.solved}
            onClick={() => { setValue(wrap(value + step)); turn.retry() }}>
            {step < 0 ? '−' : '+'}{Math.abs(step) === 5 ? '5 min' : t('hour')}
          </button>)}
      </div>
      {!turn.solved && <button className="primary-button" onClick={() => turn.check(time === value)}>{t('check')}</button>}
    </> : <Choices items={options} correct={digital(time)} turn={turn}/>}
  </>
}

export default function Clock({t}: ToolProps) {
  return <Practice t={t} modes={[t('read'), t('setTime')]} create={makeTimes}>
    {(item, turn) => <TimeBoard item={item} turn={turn} t={t}/>}
  </Practice>
}
