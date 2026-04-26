import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { birthdayConfig } from '../birthdayConfig.js'
import { getCountdownParts } from '../utils/time.js'

const STORAGE_KEY = 'birthdayReached'

export default function CountdownPage() {
  const navigate = useNavigate()
  const targetDate = useMemo(() => new Date(birthdayConfig.targetDateISO), [])
  const [{ days, hours, minutes, seconds, diffMs }, setParts] = useState(() =>
    getCountdownParts(targetDate),
  )

  useEffect(() => {
    try {
      const already = localStorage.getItem(STORAGE_KEY) === '1'
      if (already) navigate('/celebrate', { replace: true })
    } catch {
      // ignore
    }
  }, [navigate])

  useEffect(() => {
    const id = window.setInterval(() => setParts(getCountdownParts(targetDate)), 250)
    return () => window.clearInterval(id)
  }, [targetDate])

  useEffect(() => {
    if (diffMs > 0) return
    onBirthdayReached()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diffMs])

  const onBirthdayReached = () => {
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // ignore
    }
    navigate('/celebrate', { replace: true })
  }

  const onReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
    window.location.reload()
  }

  return (
    <div className="page">
      <div className="shell">
        <div className="topbar" aria-hidden="true">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
        <div className="content">
          <h1 className="headline">Birthday countdown</h1>
          <p className="subhead">
            For <strong>{birthdayConfig.receiverName}</strong> from{' '}
            <strong>{birthdayConfig.senderName}</strong>
          </p>

          <div className="grid">
            <div className="card">
                {/* <div className="pill">
                  Target date: <span style={{ color: 'var(--text)' }}>{birthdayConfig.targetDateISO}</span>
                </div> */}

              <div className="timerRow" role="timer" aria-label="Countdown timer">
                <div className="timeBox">
                  <div className="timeVal">{days}</div>
                  <div className="timeLbl">Days</div>
                </div>
                <div className="timeBox">
                  <div className="timeVal">{String(hours).padStart(2, '0')}</div>
                  <div className="timeLbl">Hours</div>
                </div>
                <div className="timeBox">
                  <div className="timeVal">{String(minutes).padStart(2, '0')}</div>
                  <div className="timeLbl">Minutes</div>
                </div>
                <div className="timeBox">
                  <div className="timeVal">{String(seconds).padStart(2, '0')}</div>
                  <div className="timeLbl">Seconds</div>
                </div>
              </div>

              <div className="btnRow">
                {/* ⚠️ TEST BUTTON - delete it from here⚠️ */}
                {/* <button
                  type="button"
                  className="btn btnPrimary"
                  onClick={onBirthdayReached}
                  title="Skip countdown and see celebration"
                >
                  Test Celebration
                </button> */}
                {/* ⚠️ END TEST BUTTON - DELETE UP TO HERE ⚠️ */}

                {/* <button type="button" className="btn" onClick={onReset} title="Clear stored state">
                  Reset
                </button> */}
              </div>

              {/* <div className="footerNote">
                Tip: after you test celebration, use <strong>Reset</strong> to go back to countdown.
              </div> */}
            </div>

            <div className="card">
              {/* <div className="pill">Message preview</div> */}
              <p className="msg">{birthdayConfig.message}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

