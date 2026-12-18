import { useState } from 'react'
import { Listen, Practice, type Turn } from '../shared/Practice'
import { shuffled } from '../shared/random'
import { speak, type ToolProps } from '../shared/toolTypes'

const vocabulary = {
  en: [
    '🐈 c a t', '🐕 d o g', '☀️ s u n', '🚌 b u s', '🐖 p i g', '🛏️ b e d',
    '🐀 r a t', '🦊 f o x', '🧢 c a p', '🥫 c a n', '🐔 h e n', '🐜 a n t',
    '🐟 f i sh', '🚢 sh i p', '🐑 sh ee p', '🌙 m oo n', '👣 f ee t', '🦆 d u ck',
    '🦀 c r a b', '🐸 f r o g', '🪺 n e s t', '⛺ t e n t', '🔔 b e ll', '🏖️ s a n d',
  ],
  de: [
    '🚌 B u s', '🎩 H u t', '🐟 F i sch', '🏠 H au s', '🐁 M au s', '🌳 B au m',
    '🦈 H ai', '🦉 Eu l e', '🐝 B ie n e', '🍦 Ei s', '🪢 S ei l', '🦵 B ei n',
    '🌙 M o n d', '🐕 H u n d', '👃 N a s e', '🌹 R o s e', '🦁 L ö w e', '🐄 K uh',
    '🌷 B l u m e', '☁️ W o l k e', '🦓 Z e b r a', '🧼 S ei f e', '🚗 Au t o', '🛏️ B e tt',
  ],
}

function makeWord(entry: string, mode: number) {
  const [image, ...parts] = entry.split(' ')
  const tiles = shuffled(parts)
  if (tiles.join('') === parts.join('')) tiles.push(tiles.shift()!)
  return { image, parts, tiles, model: mode === 0 }
}

function WordBoard({ item, turn, ...props }: ToolProps & { item: ReturnType<typeof makeWord>; turn: Turn }) {
  const { t } = props
  const { image, parts, tiles, model } = item
  const word = parts.join('')
  const [used, setUsed] = useState<number[]>([])
  const [miss, setMiss] = useState(-1)
  function place(index: number) {
    const right = tiles[index] === parts[used.length]
    setMiss(right ? -1 : index)
    if (!right) { turn.check(false); return }
    setUsed([...used, index])
    if (used.length + 1 === parts.length) {
      turn.check(true)
      speak(word, props.language, props.sound)
    } else turn.retry()
  }

  return <>
    <h2>{t('buildWord')}</h2>
    <div className="word-clue">
      <span role="img" aria-label={word}>{image}</span>
      <div>
        {(model || turn.hinting || turn.solved) && <strong>{word}</strong>}
        <Listen {...props} text={word} />
      </div>
    </div>
    <div className="word-slots" aria-live="polite">
      {parts.map((part, i) => <span key={i} className={i === used.length ? 'current' : ''}>
        {i < used.length ? part : i === used.length ? '?' : ''}
      </span>)}
    </div>
    <div className="choices tiles">
      {tiles.map((part, i) => <button key={i} onClick={() => place(i)} disabled={used.includes(i)}
        className={miss === i ? 'miss' : turn.hinting && parts[used.length] === part ? 'suggested' : ''}>{part}</button>)}
    </div>
  </>
}

export default function Words(props: ToolProps) {
  const {t, language} = props
  return <Practice key={language} t={t} modes={[t('copyWord'), t('spellWord')]}
    create={mode => shuffled(vocabulary[language]).slice(0, 5).map(entry => makeWord(entry, mode))}>
    {(item, turn) => <WordBoard {...props} item={item} turn={turn} />}
  </Practice>
}
