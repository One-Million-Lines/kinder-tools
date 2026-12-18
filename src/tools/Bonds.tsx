import { useState } from 'react'
import { Choices, Practice, type Turn } from '../shared/Practice'
import { choices, range, shuffled } from '../shared/random'
import type { ToolProps } from '../shared/toolTypes'

function makeFrames(mode: number) {
  const whole = mode ? 10 : 5
  return shuffled(range(1, whole)).slice(0, 5).map(missing => ({
    whole, missing, options: choices(missing, range(1, whole)),
  }))
}

function Frame({ t, item, turn }: Pick<ToolProps, 't'> & {item: ReturnType<typeof makeFrames>[number]; turn: Turn}) {
  const { whole, missing, options } = item
  const [filled, setFilled] = useState<number[]>([])
  const start = whole - missing
  return <>
    <h2>{t('howManyMore').replace('#', String(whole))}</h2>
    <div className="equation">{start} + <b>{turn.solved ? missing : '?'}</b> = {whole}</div>
    <div className="ten-frame">
      {range(1, whole).map(i => i <= start ? <span key={i} role="img" aria-label={t('counter')} /> :
        <button key={i} disabled={turn.solved} aria-pressed={turn.solved || filled.includes(i)}
          aria-label={`${t('space')} ${i}`}
          onClick={() => setFilled(filled.includes(i) ? filled.filter(n => n !== i) : [...filled, i])}/>)}
    </div>
    <p className="help">{turn.hinting ? t('frameHint') : t('frameTap')}</p>
    <Choices turn={turn} items={options} correct={missing}/>
  </>
}

export default function Bonds({ t }: ToolProps) {
  return <Practice t={t} modes={[t('makeFive'), t('makeTen')]} create={makeFrames}>
    {(item, turn) => <Frame t={t} item={item} turn={turn} />}
  </Practice>
}
