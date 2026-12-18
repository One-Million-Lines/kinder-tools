import { useState } from 'react'
import { Choices, Practice, type Turn } from '../shared/Practice'
import { choices, pick, range, shuffled } from '../shared/random'
import type { ToolProps } from '../shared/toolTypes'

function makeGarden(mode: number) {
  const factors = range(2, 10)
  return [...shuffled([2, 5, 10]), ...shuffled([3, 4, 6, 7, 8, 9]).slice(0, 2)].map(cols => {
    const rows = pick(range(2, 6))
    const total = rows * cols
    const divide = mode === 1
    const answer = divide ? cols : total
    const options = choices(answer, divide ? factors : [total - cols, total + cols, total - rows, total + rows, rows + cols])
    return { rows, cols, total, divide, answer, options }
  })
}

function FlowerBed({item, turn, t}: Pick<ToolProps, 't'> & { item: ReturnType<typeof makeGarden>[number]; turn: Turn }) {
  const { rows, cols, total, divide, answer, options } = item
  const [count, setCount] = useState(0)
  return <>
    <h2>{t(divide ? 'howManyPerRow' : 'howManyFlowers')}</h2>
    <div className="equation">{divide ? `${total} ÷ ${rows}` : `${rows} × ${cols}`} = <b>{turn.solved ? answer : '?'}</b></div>
    <div className="flower-bed">
      {range(1,rows).map(row =>
        <button key={row} disabled={turn.solved} className={row <= count || turn.solved ? 'bloom' : ''}
          aria-label={`${t('row')} ${row}, ${cols} × ${t('flower')}`} onClick={() => setCount(row === count ? 0 : row)}>
          {range(1, cols).map(col => <span key={col} role="img" aria-label={t('flower')}>🌼</span>)}
          {(turn.hinting || row <= count || turn.solved) && <b>{divide ? row : row * cols}</b>}
        </button>)}
    </div>
    <p className="help">
      {turn.solved ? `${rows} × ${cols} = ${total}  ·  ${total} ÷ ${rows} = ${cols}` :
        turn.hinting ? t(divide ? 'divideHint' : 'multiplyHint') : t('gardenTap')}
    </p>
    <Choices turn={turn} items={options} correct={answer} />
  </>
}

export default function Garden({ t }: ToolProps) {
  return <Practice t={t} modes={[t('multiply'), t('divide')]} create={makeGarden}>
    {(item, turn) => <FlowerBed item={item} turn={turn} t={t} />}
  </Practice>
}
