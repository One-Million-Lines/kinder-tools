import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Home, readAge, type Tool, type Age } from './Home'
import { Sun, BookFox } from './shared/Art'
import { translate, type Language, type MessageKey } from './shared/i18n'

type Modal = 'setup' | 'pin' | 'settings' | null
type Settings = { language: Language; sound: boolean; duration: number }

const SETTINGS_KEY = 'kinderwelt-settings-v1'
const DEADLINE_KEY = 'kinderwelt-deadline-v1'
function readSettings(): Settings {
  try {
    const value = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')
    return {
      language: value.language === 'en' ? 'en' : 'de',
      sound: value.sound !== false,
      duration: [5, 10, 20, 30].includes(value.duration) ? value.duration : 10,
    }
  } catch {
    return { language: 'de', sound: true, duration: 10 }
  }
}

function hasParentPin() { return !!localStorage.getItem('kinderwelt-parent-pin-v1') }

export default function App() {
  const [settings, setSettings] = useState<Settings>(readSettings)
  const [deadline, setDeadline] = useState<number>(() => Number(localStorage.getItem(DEADLINE_KEY)) || 0)
  const [now, setNow] = useState(Date.now())
  const [tool, setTool] = useState<Tool | null>(null)
  const [age, setAge] = useState<Age>(readAge)
  const lastCard = useRef<string | null>(null)
  const [modal, setModal] = useState<Modal>(() => hasParentPin() ? null : 'setup')
  const [pin, setPin] = useState('')
  const [repeatPin, setRepeatPin] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [fullscreen, setFullscreen] = useState(Boolean(document.fullscreenElement))
  const [fullscreenError, setFullscreenError] = useState(false)
  const t = (key: MessageKey) => translate(settings.language, key)
  const remaining = Math.max(0, Math.ceil((deadline - now) / 1000))
  const active = remaining > 0

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    const onVisible = () => setNow(Date.now())
    document.addEventListener('visibilitychange', onVisible)
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onVisible) }
  }, [])
  useEffect(() => { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); document.documentElement.lang = settings.language }, [settings])
  useEffect(() => { localStorage.setItem(DEADLINE_KEY, String(deadline)) }, [deadline])
  useEffect(() => { if (!active) setTool(null) }, [active])
  useLayoutEffect(() => {
    if (tool) {
      lastCard.current = tool.id
      window.scrollTo(0, 0)
      document.querySelector<HTMLElement>('.tool-header h1')?.focus({ preventScroll: true })
    } else if (lastCard.current) {
      const card = document.getElementById(lastCard.current)
      card?.focus({ preventScroll: true })
      card?.scrollIntoView({ block: 'nearest' })
      lastCard.current = null
    }
  }, [tool])
  useEffect(() => () => window.speechSynthesis?.cancel(), [tool, settings.language, settings.sound, active])
  useEffect(() => {
    const update = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])

  async function toggleFullscreen() {
    setFullscreenError(false)
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen()
      else setFullscreenError(true)
    } catch { setFullscreenError(true) }
  }

  function startSession() {
    setDeadline(Date.now() + settings.duration * 60_000)
    setNow(Date.now())
    setModal(null)
    setTool(null)
    setPin('')
    setRepeatPin('')
    setError('')
  }

  function openParent() {
    setPin('')
    setError('')
    setModal(hasParentPin() ? 'pin' : 'setup')
  }

  async function submitPin() {
    if (busy) return
    if (!/^\d{4}$/.test(pin)) { setError(t('pinLength')); return }
    setBusy(true)
    try {
      if (modal === 'setup') {
        if (pin !== repeatPin) { setError(t('pinMismatch')); return }
        const { setPin } = await import('./shared/pin')
        await setPin(pin)
        startSession()
      } else {
        const { verifyPin } = await import('./shared/pin')
        if (await verifyPin(pin)) { setModal('settings'); setPin(''); setError('') }
        else setError(t('wrongPin'))
      }
    } finally { setBusy(false) }
  }

  const clockText = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`
  const Activity = tool?.render
  const languagePicker = <div className="setting-row">
    <span>{t('language')}</span>
    <div className="segmented">
      {(['de', 'en'] as const).map(language =>
        <button key={language} lang={language} aria-pressed={settings.language === language}
          className={settings.language === language ? 'selected' : ''}
          onClick={() => { setSettings({ ...settings, language }); setError('') }}>
          {language === 'de' ? 'Deutsch' : 'English'}
        </button>
      )}
    </div>
  </div>
  return (
    <div className="app-shell">
      <div inert={!!modal}>
      <header className="topbar">
        <button className="brand" onClick={() => setTool(null)} aria-label={t('home')}><Sun /><span>{t('brand')}</span></button>
        <div className="topbar-actions">
          {active && <div className={`timer-pill ${remaining <= 120 ? 'timer-soon' : ''}`} aria-label={`${t('timeLeft')}: ${clockText}`}><span>⏳</span><span className="timer-label">{t('timeLeft')}</span><strong>{clockText}</strong></div>}
          <button className="parent-button" onClick={openParent} aria-label={t('parent')} title={t('parent')}>⚙ <span>{t('parent')}</span></button>
        </div>
      </header>

      {!active && modal !== 'setup' ? (
        <main className="break-screen">
          <div className="break-art" aria-hidden="true"><span className="moon">🌙</span><span className="break-star star-a">✦</span><span className="break-star star-b">✦</span><span className="break-star star-c">✦</span></div>
          <h1>{t('timeUp')}</h1><p>{t('timeUpDetail')}</p>
          <button className="primary-button" onClick={openParent}>🔒 {t('moreTime')}</button>
        </main>
      ) : tool && Activity ? (
        <main className="tool-layout">
          <div className="tool-header"><button aria-label={t('home')} className="back-button" onClick={() => setTool(null)}>← <span>{t('home')}</span></button><h1 tabIndex={-1}>{t(tool.id)}</h1><span className="tool-header-spacer" /></div>
          <Activity language={settings.language} t={t} sound={settings.sound} />
        </main>
      ) : (
        <Home t={t} age={age} chooseAge={value => {
          setAge(value)
          localStorage.setItem('kinderwelt-group', value)
        }} open={setTool} />
      )}
      </div>

      {modal && <div className="modal-backdrop" role="presentation"><div className="parent-modal" role="dialog" aria-modal="true" aria-label={t(modal === 'setup' ? 'setupTitle' : modal === 'pin' ? 'enterPin' : 'settings')}>
        <div className="modal-top"><BookFox compact />{active && modal !== 'setup' && <button className="icon-close" onClick={() => setModal(null)} aria-label={t('close')}>×</button>}</div>
        {modal === 'setup' || modal === 'pin' ? <>
          <h2>{t(modal === 'setup' ? 'setupTitle' : 'enterPin')}</h2>
          {modal === 'setup' && <><p>{t('setupText')}</p>{languagePicker}</>}
          <label className="form-label">{t('pin')}<input type="password" inputMode="numeric" pattern="[0-9]*" maxLength={4} autoComplete="off" value={pin} onChange={event => { setPin(event.target.value.replace(/\D/g, '').slice(0, 4)); setError('') }} onKeyDown={event => { if (event.key === 'Enter') void submitPin() }} /></label>
          {modal === 'setup' && <label className="form-label">{t('repeatPin')}<input type="password" inputMode="numeric" pattern="[0-9]*" maxLength={4} autoComplete="off" value={repeatPin} onChange={event => { setRepeatPin(event.target.value.replace(/\D/g, '').slice(0, 4)); setError('') }} onKeyDown={event => { if (event.key === 'Enter') void submitPin() }} /></label>}
          {modal === 'setup' && <DurationPicker duration={settings.duration} onChange={duration => setSettings({ ...settings, duration })} t={t} />}
          {modal === 'setup' && <button className="secondary-button fullscreen-button" onClick={() => void toggleFullscreen()}>⛶ {t(fullscreen ? 'exitFullscreen' : 'fullscreen')}</button>}
          {fullscreenError && <p className="form-error" role="alert">{t('fullscreenUnavailable')}</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button modal-submit" disabled={busy} onClick={() => void submitPin()}>{t(modal === 'setup' ? 'start' : 'unlock')}</button>
          {modal === 'pin' && active && <button className="text-button" onClick={() => setModal(null)}>{t('cancel')}</button>}
        </> : <>
          <h2>{t('settings')}</h2>
          <DurationPicker duration={settings.duration} onChange={duration => setSettings({ ...settings, duration })} t={t} />
          {languagePicker}
          <div className="setting-row"><span>{t('sound')}</span><div className="segmented"><button className={settings.sound ? 'selected' : ''} onClick={() => setSettings({ ...settings, sound: true })}>{t('soundOn')}</button><button className={!settings.sound ? 'selected' : ''} onClick={() => setSettings({ ...settings, sound: false })}>{t('soundOff')}</button></div></div>
          <button className="secondary-button fullscreen-button" onClick={() => void toggleFullscreen()}>⛶ {t(fullscreen ? 'exitFullscreen' : 'fullscreen')}</button>
          {fullscreenError && <p className="form-error" role="alert">{t('fullscreenUnavailable')}</p>}
          <button className="primary-button modal-submit" onClick={startSession}>{t(active ? 'restart' : 'start')}</button>
          <p className="parent-note">{t('parentNote')}</p>
        </>}
      </div></div>}
    </div>
  )
}

function DurationPicker({ duration, onChange, t }: { duration: number; onChange: (value: number) => void; t: (key: MessageKey) => string }) {
  return <div className="duration-picker"><span className="form-label">{t('duration')}</span><div className="duration-options">{[5, 10, 20, 30].map(value => <button key={value} className={duration === value ? 'selected' : ''} onClick={() => onChange(value)}><strong>{value}</strong><small>{t('minutes')}</small></button>)}</div></div>
}
