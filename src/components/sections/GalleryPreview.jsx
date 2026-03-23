import { Link } from 'react-router-dom'

// Real Unsplash photos for the gallery
const slides = [
  [
    { src:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=75', label:'Education Programme' },
    { src:'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=400&q=75', label:'Early Learning Camp' },
    { src:'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&q=75', label:'Child Development' },
  ],
  [
    { src:'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=400&q=75', label:'Skill Development' },
    { src:'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&q=75', label:'Community Welfare' },
    { src:'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&q=75', label:'Learning Support' },
  ],
]

import { useState } from 'react'

export default function GalleryPreview() {
  const [slide, setSlide] = useState(0)
  const items = slides[slide]

  return (
    <section style={{ padding: '60px 0', background: '#F7F8FA' }}>
      <div className="container">
        <div className="section-heading">
          <h2>Our Impact Gallery</h2>
          <div className="bar" />
          <p>A visual journey through our welfare programs, community outreach and social impact initiatives within local community.</p>
        </div>

        {/* Gallery grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 22 }} className="gal-grid">
          {items.map((img, i) => (
            <div key={i} style={{ borderRadius: 8, overflow: 'hidden', position: 'relative', height: 200, boxShadow: '0 4px 16px rgba(0,0,0,.1)' }}>
              <img src={img.src} alt={img.label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform .4s ease' }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent,rgba(0,0,0,.65))', padding: '18px 14px 12px' }}>
                <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{img.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 24 }}>
          {slides.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)}
              style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 20, border: 'none', background: i === slide ? '#CC2229' : '#c8d4e8', padding: 0, cursor: 'pointer', transition: 'all .3s' }} />
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <Link to="/gallery" className="btn btn-red">See More Images</Link>
        </div>
      </div>
      <style>{`@media(max-width:600px){.gal-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
