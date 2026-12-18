import { Choices, Listen, Practice } from '../shared/Practice'
import { shuffled } from '../shared/random'
import type { ToolProps } from '../shared/toolTypes'
import { storyBank } from './storyBank'

export default function Stories(props: ToolProps) {
  const { t, language } = props
  function makeStories() {
    return shuffled(storyBank[language]).slice(0, 3).flatMap(story =>
      story.questions.map(([prompt, answer, b, c, clue, explanation]) =>
        ({ ...story, prompt, answer, options: shuffled([answer, b, c]), clue, explanation })))
  }
  return <Practice t={t} key={language} create={makeStories}>
    {(story, turn) => <div className="story">
      <article>
        <h2>{story.title}</h2>
        <p>{story.lines.map((line, i) =>
          <span key={i} className={(turn.hinting || turn.solved) && i === story.clue ? 'clue' : ''}>{line} </span>)}</p>
        <Listen {...props} text={story.lines.join(' ') + ' ' + story.prompt} />
      </article>
      <div>
        <h3>{story.prompt}</h3>
        <Choices items={story.options} correct={story.answer} turn={turn} />
        {(turn.hinting || turn.solved) && <p className="help">{turn.solved ? story.explanation : t('reread')}</p>}
      </div>
    </div>}
  </Practice>
}
