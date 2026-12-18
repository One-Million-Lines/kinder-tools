import { Choices, Practice, Listen } from '../shared/Practice'
import { choices, pick, range, shuffled } from '../shared/random'
import type { ToolProps } from '../shared/toolTypes'

const shapes = {
  circle: <circle cx="50" cy="50" r="41" fill="#f47765"/>,
  triangle: <path d="M50 7L96 89H4Z" fill="#efab28"/>,
  square: <rect x="12" y="12" width="76" height="76" fill="#8974d8"/>,
  heart: <path d="M50 90C-42 28 35-13 50 25C65-13 142 28 50 90Z" fill="#e36597"/>,
  starShape: <path d="M50 4L64 32L96 38L73 60L79 93L50 77L21 93L27 60L4 38L36 32Z" fill="#519ce0"/>,
  oval: <ellipse cx="50" cy="50" rx="28" ry="45" fill="#41ad90"/>,
}
type ShapeName = keyof typeof shapes
const names = Object.keys(shapes) as ShapeName[]

function Shape({ name, t }: { name: ShapeName; t: ToolProps['t'] }) {
  return <svg viewBox="0 0 100 100" role="img" aria-label={t(name)}>{shapes[name]}</svg>
}

export function Shapes(props: ToolProps) {
  const { t } = props
  return <Practice t={t} modes={[t('twoShapes'), t('threeShapes')]}
    create={mode => shuffled(names).map(name => ({ name, options: choices(name, names, mode + 2) }))}>
    {({name, options}, turn) => <>
      <h2>{t('matchShape')}</h2>
      <div className={`shape-target ${turn.solved || turn.hinting ? '' : 'shadow'}`}>
        <Shape name={name} t={t}/>
      </div>
      <div className="shape-name">
        <strong>{t(name)}</strong>
        <Listen {...props} text={t(name)} />
      </div>
      <Choices items={options} correct={name} turn={turn} render={item => <Shape name={item} t={t}/>}/>
    </>}
  </Practice>
}

function makePatterns(mode: number) {
  return range(0, 4).map(i => {
    const picked = shuffled(names)
    const unit = mode ? pick([[0, 1, 2], [0, 0, 1], [0, 1, 1]]).map(j => picked[j]) : picked.slice(0, 2)
    const series = [...unit, ...unit, ...unit.slice(0, i % unit.length)]
    const next = unit[series.length % unit.length]
    return { unit, series, next, options: shuffled(picked.slice(0, 2 + mode)) }
  })
}

export function Patterns(props: ToolProps) {
  const { t } = props
  return <Practice t={t} modes={[t('simplePattern'), t('longPattern')]} create={makePatterns}>
    {({unit, series, next, options}, turn) => <>
      <h2>{t('continuePattern')}</h2>
      <div className="strand">
        {series.map((name, i) => <span key={i} className={turn.hinting && i < unit.length ? 'repeat' : ''}>
          <Shape name={name} t={t}/>
        </span>)}
        <span className="missing">{turn.solved ? <Shape name={next} t={t}/> : '?'}</span>
      </div>
      <div className="shape-name">
        {turn.hinting && <strong>{t('patternHint')}</strong>}
        <Listen {...props} text={series.map(name => t(name)).join(', ') + '. ' + t('continuePattern')}/>
      </div>
      <Choices items={options} correct={next} turn={turn} render={item => <Shape name={item} t={t}/>}/>
    </>}
  </Practice>
}
