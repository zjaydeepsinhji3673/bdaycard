import { birthdayConfig } from '../birthdayConfig.js'

export default function PhotoGallery() {
  return (
    <div className="gallery" aria-label="Photo gallery">
      {birthdayConfig.photos.map((src, idx) => (
        <img
          key={src}
          className="photo"
          src={src}
          alt={`Photo ${idx + 1}`}
          loading="lazy"
        />
      ))}
    </div>
  )
}

