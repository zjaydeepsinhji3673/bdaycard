import { useMemo, useState } from 'react'

export default function YouTubeMusicPlayer({ videoId }) {
  const [enabled, setEnabled] = useState(false)

  const cleanId = useMemo(() => {
    const v = typeof videoId === 'string' ? videoId.trim() : ''
    return v.length ? v : ''
  }, [videoId])

  const canUse = cleanId.length > 0

  if (!canUse) return null

  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(cleanId)}?autoplay=1&loop=1&playlist=${encodeURIComponent(
    cleanId,
  )}&controls=1&rel=0&modestbranding=1`

  return (
    <div style={{ marginTop: 10 }}>
      {!enabled ? (
        <button type="button" className="btn btnPrimary" onClick={() => setEnabled(true)}>
          Play YouTube song
        </button>
      ) : (
        <div style={{ marginTop: 10 }}>
          <div className="footerNote">
            If it doesn’t start, press play in the player (browser policy).
          </div>
          <div style={{ position: 'relative', paddingTop: '56.25%', marginTop: 10 }}>
            <iframe
              title="YouTube music player"
              src={src}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: 14,
                background: 'rgba(0,0,0,0.2)',
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}

