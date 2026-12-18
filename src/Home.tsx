import type { ComponentType } from 'react'
import Drawing from './tools/Drawing'
import Coloring from './tools/Coloring'
import Letters from './tools/Letters'
import Numbers from './tools/Numbers'
import { Shapes, Patterns } from './tools/Shapes'
import Words from './tools/Words'
import Bonds from './tools/Bonds'
import Stories from './tools/Stories'
import Hops from './tools/Hops'
import Garden from './tools/Garden'
import Clock from './tools/Clock'
import { BookFox, Sticker } from './shared/Art'
import type { MessageKey } from './shared/i18n'
import type { ToolProps } from './shared/toolTypes'

const groups = [
  { age: '2–4', intro: 'together', tools: [
    { id: 'draw', tint: 'peach', render: Drawing },
    { id: 'color', tint: 'lavender', render: Coloring },
    { id: 'shapes', tint: 'mint', render: Shapes },
    { id: 'patterns', tint: 'butter', render: Patterns },
  ] },
  { age: '4–6', intro: 'early', tools: [
    { id: 'letters', tint: 'sky', render: Letters },
    { id: 'numbers', tint: 'butter', render: Numbers },
    { id: 'words', tint: 'rose', render: Words },
    { id: 'bonds', tint: 'mint', render: Bonds },
  ] },
  { age: '7–9', intro: 'school', tools: [
    { id: 'stories', tint: 'lavender', render: Stories },
    { id: 'hops', tint: 'mint', render: Hops },
    { id: 'garden', tint: 'peach', render: Garden },
    { id: 'clock', tint: 'sky', render: Clock },
  ] },
] as const satisfies readonly {
  age: string
  intro: MessageKey
  tools: readonly { id: MessageKey; tint: string; render: ComponentType<ToolProps> }[]
}[]

export type Tool = (typeof groups)[number]['tools'][number]
export type Age = (typeof groups)[number]['age'] | 'all'

export function readAge(): Age {
  const saved = localStorage.getItem('kinderwelt-group')
  return groups.find(group => group.age === saved)?.age ?? 'all'
}

type HomeProps = Pick<ToolProps, 't'> & {
  age: Age
  chooseAge: (age: Age) => void
  open: (tool: Tool) => void
}

export function Home({ t, age, chooseAge, open }: HomeProps) {
  const label = (value: Age) => value === 'all' ? t('all') : t('age').replace('#', value)
  return (
    <main className="home-screen">
      <div className="welcome">
        <div>
          <h1>{t('hello')}</h1>
          <p>{t('subtitle')}</p>
          <div className="age-picker" role="group" aria-label={t('filter')}>
            {(['all', ...groups.map(group => group.age)] as const).map(value =>
              <button key={value} aria-pressed={age === value} onClick={() => chooseAge(value)}>
                {value === 'all' && <svg aria-hidden="true" viewBox="0 0 18 18" fill="currentColor">
                  {[0, 1, 2, 3].map(i => <rect key={i} x={(i%2)*10} y={Math.floor(i/2)*10} width="8" height="8" rx="2.5" />)}
                </svg>}
                {label(value)}
              </button>
            )}
          </div>
        </div>
        <BookFox />
      </div>
      {groups.filter(group => age === 'all' || group.age === age).map(group =>
        <section key={group.age} className="shelf" aria-labelledby={group.intro}>
          <div className="shelf-heading">
            <h2 id={group.intro}>{label(group.age)}</h2>
            <span>{t(group.intro)}</span>
          </div>
          <div className="catalog">
            {group.tools.map(item =>
              <button key={item.id} id={item.id} className={`activity ${item.tint}`} onClick={() => open(item)}>
                <Sticker id={item.id} />
                <strong>{t(item.id)}</strong>
                <small>{t(`${item.id}Description`)}</small>
                <span className="launch" aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </section>
      )}
    </main>
  )
}
