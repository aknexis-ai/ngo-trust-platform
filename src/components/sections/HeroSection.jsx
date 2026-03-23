import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const stats = [
  { num: '08+',  label: 'Community-Based\nEducational Initiative' },
  { num: '100+', label: 'Children\nBenefitted' },
  { num: '200+', label: 'Operational Area\nAlindra, Nadiad' },
  { num: '2023', label: 'Working\nSince' },
]

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(t) }, [])

  return (
    <section style={{ position: 'relative', minHeight: 520, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* ── BACKGROUND IMAGE — teacher with children (matches reference) ── */}
      <img
        src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&q=85&auto=format&fit=crop&crop=center"
        alt="Teacher with children learning"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 25%' }}
      />

      {/* ── BLUE OVERLAY — exactly like screenshot (strong left, fading right) ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(100deg, rgba(13,27,62,0.92) 0%, rgba(27,61,122,0.82) 45%, rgba(27,61,122,0.55) 70%, rgba(27,61,122,0.30) 100%)',
      }}/>

      {/* ── HERO BODY ── */}
      <div style={{
        position: 'relative', flex: 1,
        maxWidth: 1200, margin: '0 auto', width: '100%',
        padding: '68px 20px 50px',
        display: 'flex', alignItems: 'center',
      }}>
        {/* Left: text content */}
        <div style={{
          maxWidth: 590,
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity .9s ease, transform .9s ease',
        }}>
          {/* Red pill badge — exact from screenshot */}
          <div style={{
            display: 'inline-block',
            background: '#CC2229',
            color: '#fff', padding: '5px 16px',
            fontSize: 12, fontWeight: 700, letterSpacing: 1,
            textTransform: 'uppercase', marginBottom: 22, borderRadius: 3,
          }}>
            Government Registered Trust · Established 2023
          </div>

          {/* H1 — matches screenshot exactly */}
          <h1 style={{ fontSize: 'clamp(28px,4.5vw,50px)', fontWeight: 900, lineHeight: 1.18, color: '#fff', marginBottom: 20 }}>
            Supporting Early<br/>
            Childhood Education{' '}
            <span style={{ color: '#7ec8e3' }}>For<br/>
            Rural Community<br/>
            Children</span>
          </h1>

          {/* Sub paragraph */}
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.82)', lineHeight: 1.8, marginBottom: 32, maxWidth: 510 }}>
            Shree Kankai Mataji Education &amp; Charitable Trust is committed to providing accessible foundational education and value-based learning opportunities to children belonging to rural and economically weaker communities through its Bhavya Pre-School initiative.
          </p>

          {/* CTA buttons — red + outline-white, exactly like screenshot */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/donate" style={{
              display: 'inline-block', background: '#CC2229', color: '#fff',
              padding: '14px 30px', borderRadius: 5, fontWeight: 700, fontSize: 15,
              textDecoration: 'none', boxShadow: '0 4px 20px rgba(204,34,41,0.45)',
              transition: 'background .2s',
            }}
            onMouseOver={e => e.currentTarget.style.background='#aa1a20'}
            onMouseOut={e => e.currentTarget.style.background='#CC2229'}>
              Donate Now — Support a Child
            </Link>
            <Link to="/volunteer" style={{
              display: 'inline-block', background: 'transparent', color: '#fff',
              padding: '14px 30px', borderRadius: 5, fontWeight: 600, fontSize: 15,
              textDecoration: 'none', border: '2px solid rgba(255,255,255,0.75)',
              transition: 'all .2s',
            }}
            onMouseOver={e => { e.currentTarget.style.background='rgba(255,255,255,0.14)'; e.currentTarget.style.borderColor='#fff' }}
            onMouseOut={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='rgba(255,255,255,0.75)' }}>
              Become a Volunteer
            </Link>
          </div>
        </div>

        {/* Right: stats — positioned bottom-right like screenshot */}
        <div style={{
          position: 'absolute', right: 20, bottom: 30,
          display: 'flex', gap: 36,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 1s ease .5s',
        }} className="hero-stats-desk">
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(24px,3.2vw,42px)', fontWeight: 900, color: '#fff', lineHeight: 1 }}>
                {s.num}
              </div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 6, lineHeight: 1.45, whiteSpace: 'pre-line' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .hero-stats-desk{
            position:static !important;
            padding:0 20px 28px;
            justify-content:space-around;
            gap:10px !important;
          }
        }
      `}</style>
    </section>
  )
}
