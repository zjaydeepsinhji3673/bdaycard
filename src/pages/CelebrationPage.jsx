import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { birthdayConfig } from '../birthdayConfig.js'
import ConfettiBurst from '../components/ConfettiBurst.jsx'
import MusicPlayer from '../components/MusicPlayer.jsx'
import YouTubeMusicPlayer from '../components/YouTubeMusicPlayer.jsx'
import PhotoGallery from '../components/PhotoGallery.jsx'

export default function CelebrationPage() {
  const [confettiOn, setConfettiOn] = useState(true)

  useEffect(() => {
    const id = window.setTimeout(() => setConfettiOn(false), 2600)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className="page">
      <ConfettiBurst active={confettiOn} />
      <div className="shell">
        <div className="topbar" aria-hidden="true">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
        </div>
        <div className="content">
          <h1 className="headline">Happy Birthday, {birthdayConfig.receiverName}!</h1>
          <p className="subhead">
            From <strong>{birthdayConfig.senderName}</strong>
          </p>

          <div className="grid">
            <div className="card">
              {/* <div className="pill">Your message</div> */}
              <p className="msg">{birthdayConfig.message}</p>
              {/* <MusicPlayer src={birthdayConfig.musicSrc} /> */}
              {/* <YouTubeMusicPlayer videoId={birthdayConfig.youtubeVideoId} /> */}

              <div className="btnRow">
                <button type="button" className="btn" onClick={() => setConfettiOn(true)}>
                  Confetti again
                </button>
                <Link className="btn" to="/">
                  Back
                </Link>
              </div>
            </div>

            <div className="card">
              {/* <div className="pill">Photos</div> */}
              <PhotoGallery />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

