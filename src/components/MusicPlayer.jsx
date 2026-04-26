import { useEffect, useMemo, useRef, useState } from 'react'

export default function MusicPlayer({ src }) {
  const audioRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [playing, setPlaying] = useState(false)

  const canUse = useMemo(() => typeof src === 'string' && src.trim().length > 0, [src])

  useEffect(() => {
    const el = audioRef.current
    if (!el) return

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    el.addEventListener('play', onPlay)
    el.addEventListener('pause', onPause)
    return () => {
      el.removeEventListener('play', onPlay)
      el.removeEventListener('pause', onPause)
    }
  }, [])

  const onToggleEnabled = async () => {
    if (!canUse) return
    setEnabled(true)
    const el = audioRef.current
    if (!el) return
    try {
      await el.play()
    } catch {
      // Some browsers may block autoplay even after gesture; user can retry.
    }
  }

  const onTogglePlay = async () => {
    const el = audioRef.current
    if (!el) return
    try {
      if (el.paused) await el.play()
      else el.pause()
    } catch {
      // ignore
    }
  }

  if (!canUse) return null

  return (
    <div className="btnRow" aria-label="Music controls">
      {!enabled ? (
        <button type="button" className="btn btnPrimary" onClick={onToggleEnabled}>
          Play music
        </button>
      ) : (
        <button type="button" className="btn" onClick={onTogglePlay}>
          {playing ? 'Pause music' : 'Play music'}
        </button>
      )}
      <audio ref={audioRef} src={src} loop preload="auto" />
    </div>
  )
}

