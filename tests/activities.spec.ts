import { test, expect, type Page } from '@playwright/test'
import { storyBank } from '../src/tools/storyBank'

async function setup(page: Page, language: 'de' | 'en' = 'en') {
  await page.goto('/')
  const modal = page.getByRole('dialog')
  await modal.getByText(language === 'en' ? 'English' : 'Deutsch').click()
  await page.evaluate(() => document.fonts.ready)
  await expect(modal.locator('.modal-submit')).toBeInViewport({ratio: 1})
  for (const field of await modal.locator('input').all()) await field.fill('1234')
  await modal.locator('.modal-submit').click()
  await expect(modal).toBeHidden()
  await expect(page.locator('.timer-pill')).toBeVisible()
}

async function advance(page: Page) {
  await expect(page.locator('.round-footer .solved')).toBeVisible()
  await page.locator('.round-footer button').click()
}

async function answer(page: Page, number: number | string) {
  const options = page.locator('.choices button')
  expect(new Set(await options.allTextContents()).size).toEqual(3)
  await page.locator('.choices').getByRole('button', { name: String(number), exact: true }).click()
  await advance(page)
}

test('age filters, parent PIN, sound, timer and offline restart', async ({page, context}) => {
  await page.clock.install()
  await setup(page)
  const deadline = () => page.evaluate(() => localStorage.getItem('kinderwelt-deadline-v1'))
  const initial = await deadline()
  await expect(page.locator('.shelf')).toHaveCount(3)
  for (const [age, ids] of [
    ['2–4', ['draw', 'color', 'shapes', 'patterns']],
    ['4–6', ['letters', 'numbers', 'words', 'bonds']],
    ['7–9', ['stories', 'hops', 'garden', 'clock']],
  ] as const) {
    await page.locator('.age-picker').getByText(age).click()
    expect(await page.locator('.activity').evaluateAll(cards => cards.map(card => card.id))).toEqual(ids)
  }
  await page.evaluate(async () => { await navigator.serviceWorker.ready })
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  await context.setOffline(true)
  await page.reload()
  await expect(page.locator('.shelf')).toHaveCount(1)
  await page.locator('#stories').click()
  await expect(page.locator('.story .listen-button')).toBeVisible()
  await page.locator('.parent-button').click()
  await page.locator('input').fill('0000')
  await page.locator('.modal-submit').click()
  await expect(page.getByRole('alert')).toContainText('not correct')
  await page.locator('input').fill('1234')
  await page.locator('.modal-submit').click()
  await page.getByRole('button', {name:'Off', exact:true}).click()
  await page.getByText('Deutsch').click()
  await page.locator('.icon-close').click()
  await expect(page.locator('.story .listen-button')).toHaveCount(0)
  expect(storyBank.de.map(s => s.title)).toContain(await page.locator('.story h2').textContent())
  await page.locator('.back-button').click()
  await page.locator('#clock').click()
  expect(await deadline()).toBe(initial)
  await page.clock.fastForward(601000)
  await expect(page.locator('.break-screen')).toBeVisible()
  await expect(page.locator('.tool-layout')).toHaveCount(0)
  await page.reload()
  await page.locator('.break-screen button').click()
  await page.locator('input').fill('1234')
  await page.locator('.modal-submit').click()
  await page.locator('.duration-options button').first().click()
  await page.locator('.modal-submit').click()
  await expect(page.locator('.timer-pill')).toContainText(/5:00|4:59/)
  await page.getByRole('button', {name:'Alle', exact:true}).click()
  await expect(page.locator('.activity')).toHaveCount(12)
})

test('drawing and coloring survive reload, letters and numbers still work', async ({page}) => {
  await setup(page)
  await page.locator('#draw').click()
  await page.locator('canvas').click()
  await page.locator('.drawing-bottom .primary-button').click()
  await expect(page.locator('.save-message')).toContainText('Saved')
  await page.locator('.back-button').click()
  await page.locator('#color').click()
  const region = page.locator('.paintable').first()
  await region.focus()
  await page.keyboard.press('Enter')
  const painted = await region.getAttribute('fill')
  expect(painted).not.toBe('#fffaf1')
  await page.reload()
  await page.locator('#color').click()
  await expect(region).toHaveAttribute('fill', painted!)
  await page.locator('.back-button').click()
  await page.locator('#draw').click()
  await page.locator('.drawing-bottom .secondary-button').click()
  await expect(page.locator('.gallery-grid img')).toHaveCount(1)
  await page.locator('.gallery-modal .icon-close').click()
  for (const [id, correct] of [['letters','A'],['numbers','1']]) {
    await page.locator('.back-button').click()
    await page.locator('#'+id).click()
    await page.locator('.answer-row').getByText(correct, {exact:true}).click()
    await expect(page.locator('.feedback.correct')).toBeVisible()
    await page.locator('.primary-button').click()
    await expect(page.locator('.lesson-badge')).toContainText('2 /')
  }
})

test('match shapes, retry, finish, replay and complete longer patterns', async ({page}) => {
  await setup(page)
  await page.locator('#shapes').click()
  await page.getByText('3 shapes').click()
  for (let i=0; i<6; i++) {
    const target = await page.locator('.shape-target svg').getAttribute('aria-label')
    const button = page.locator('.choices').getByRole('button', { name:target! })
    if (!i) {
      await page.locator(`.choices svg:not([aria-label="${target}"])`).first().click()
      await expect(page.locator('.round-footer .wrong')).toBeVisible()
      await expect(page.locator('.shape-target')).not.toHaveClass(/shadow/)
    }
    await button.click()
    await advance(page)
  }
  await page.locator('.celebrate button').click()
  await expect(page.locator('.progress')).toContainText('1 / 6')
  await page.locator('.back-button').click()
  await page.locator('#patterns').click()
  for (const length of [2,3]) {
    if (length === 3) await page.getByText('Long pattern').click()
    for (let i=0; i<5; i++) {
      const names = await page.locator('.strand svg').evaluateAll(elements => elements.map(e => e.getAttribute('aria-label')))
      const target = names[names.length % length]
      await page.locator('.choices').getByRole('button', { name: target! }).click()
      await advance(page)
    }
    await expect(page.locator('.celebrate')).toBeVisible()
  }
})

for (const language of ['en','de'] as const) {
  test('word tiles and story evidence in ' + language, async ({page}) => {
    await setup(page, language)
    await page.locator('#words').click()
    await page.locator('.segmented button').last().click()
    for (let i=0; i<5; i++) {
      const word = await page.locator('.word-clue [role=img]').getAttribute('aria-label')
      await page.locator('.round-footer button').click()
      await expect(page.locator('.word-clue strong')).toHaveText(word!)
      let left = word!
      while (left) {
        const options = page.locator('.tiles button:enabled')
        const texts = await options.allTextContents()
        // A word such as Seife contains both "e" and "ei".
        const match = texts.filter(text => left.startsWith(text)).sort((a,b) => b.length-a.length)[0]
        const next = texts.indexOf(match)
        expect(next).toBeGreaterThanOrEqual(0)
        await options.nth(next).click()
        left = left.slice(texts[next].length)
      }
      await expect(page.locator('.word-slots')).toHaveText(word!)
      await advance(page)
    }
    await page.locator('.back-button').click()
    await page.locator('#stories').click()
    for (let i=0; i<6; i++) {
      const title = await page.locator('.story h2').textContent()
      const story = storyBank[language].find(s => s.title === title)!
      const [prompt, correct, wrong, , clue, explanation] = story.questions[i%2]
      await expect(page.locator('.story h3')).toHaveText(prompt)
      await page.locator('.choices').getByText(wrong).click()
      await expect(page.locator('.clue')).toHaveText(story.lines[clue])
      await page.locator('.choices').getByText(correct).click()
      await expect(page.locator('.story .help')).toHaveText(explanation)
      await advance(page)
    }
    await expect(page.locator('.celebrate')).toBeVisible()
  })
}

test('find missing counters and solve both operations on flower arrays', async ({page}) => {
  await setup(page)
  await page.locator('#bonds').click()
  for (const size of [5,10]) {
    if (size === 10) await page.getByText('Make 10', {exact:true}).click()
    for (let i=0;i<5;i++) {
      const missing = size - await page.locator('.ten-frame span').count()
      await expect(page.locator('.ten-frame button')).toHaveCount(missing)
      await page.locator('.ten-frame button').first().click()
      await expect(page.locator('.ten-frame [aria-pressed=true]')).toHaveCount(1)
      await answer(page,missing)
    }
  }
  await page.locator('.back-button').click()
  await page.locator('#garden').click()
  for (const divide of [false,true]) {
    if (divide) await page.getByText('Divide',{exact:true}).click()
    for (let i=0;i<5;i++) {
      const rows = page.locator('.flower-bed button')
      const count = await rows.count()
      const cols = await rows.first().locator('span').count()
      await rows.first().click()
      await expect(rows.first().locator('b')).toHaveText(String(divide ? 1 : cols))
      await answer(page,divide ? cols : count * cols)
    }
  }
})

test('hop by tens and ones to add and subtract, retry and reset', async ({page}) => {
  await setup(page)
  await page.locator('#hops').click()
  await page.getByText('0 – 100').click()
  for (let i=0;i<5;i++) {
    const [a,sign,b] = (await page.locator('.equation').innerText()).split(' ')
    const check = page.getByText('Check',{exact:true})
    await check.click()
    await expect(page.locator('.round-footer .wrong')).toBeVisible()
    await page.locator('.check-row .secondary-button').click()
    for (const step of [10,1]) {
      const steps = step === 10 ? Math.floor(+b/10) : +b%10
      for (let n=0;n<steps;n++) await page.getByText(sign + step,{exact:true}).click()
    }
    const expected = sign === '+' ? +a + +b : +a - +b
    await expect(page.locator('.here')).toContainText(String(expected))
    await check.click()
    await advance(page)
  }
})

test('read the dial, then set both hands to each requested time', async ({page}) => {
  await setup(page)
  await page.locator('#clock').click()
  async function dialTime() {
    const angles = await page.locator('.dial g[stroke-linecap] path').evaluateAll(paths =>
      paths.map(p => parseFloat(p.getAttribute('transform')!.slice(7))))
    expect(angles[1]).toEqual((angles[0]*2%60)*6)
    return angles[0]*2
  }
  for (let i=0;i<5;i++) {
    const value = await dialTime()
    await answer(page, (Math.floor(value/60) || 12) + ':' + String(value%60).padStart(2,'0'))
  }
  await page.getByText('Set',{exact:true}).click()
  for (let i=0;i<5;i++) {
    const [hours,mins] = (await page.locator('.exercise h2').innerText()).split(' ').at(-1)!.split(':').map(Number)
    const target = (hours % 12)*60 + mins
    const delta = (target - await dialTime() + 720)%720
    const diff = delta > 360 ? delta - 720 : delta
    for(let n=0;n<Math.floor(Math.abs(diff)/60);n++) await page.getByText(diff>0 ? '+1 hr' : '−1 hr').click()
    for(let n=0;n<Math.abs(diff)%60/5;n++) await page.getByText(diff>0 ? '+5 min' : '−5 min').click()
    expect(await dialTime()).toBe(target)
    await page.getByText('Check',{exact:true}).click()
    await advance(page)
  }
})

test.describe('Small touch screens', () => {
  test.use({ viewport: {width: 320, height: 680}, hasTouch: true, isMobile: true })

  for (const language of ['de', 'en'] as const) {
    test('all activities fit without speech support in ' + language, async ({page}) => {
      await page.addInitScript(() => { Reflect.deleteProperty(window, 'speechSynthesis') })
      await setup(page, language)
      async function checkLayout() {
        const clipped = await page.locator('main button, .tool-header, .segmented, .topbar, .exercise > *')
          .evaluateAll(elements => elements.filter(el => {
            const {left, right} = el.getBoundingClientRect()
            return left < -1 || right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 2
          }).map(el => el.className + ' ' + el.textContent))
        expect(clipped).toEqual([])
      }
      await page.evaluate(() => document.fonts.ready)
      await checkLayout()
      const ids = await page.locator('.activity').evaluateAll(cards => cards.map(card => card.id))
      for (const id of ids) {
        await page.locator('#'+id).tap()
        await expect(page.locator('.tool-layout')).toBeVisible()
        await checkLayout()
        if (id === 'shapes') {
          await page.locator('.listen-button').tap()
          await expect(page.locator('.shape-name [role=status]')).toBeVisible()
        }
        const modes = page.locator('.practice .segmented button')
        if (await modes.count()) {
          await modes.last().tap()
          await page.locator('.round-footer button').tap()
          await checkLayout()
        }
        await page.locator('.back-button').tap()
      }
    })
  }
})
