import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'

const tickerItems = [
  'Bhavya Pre-School educational programs benefiting children in Alindra community',
  'Community-based early childhood learning initiative underway',
  'Activity-based foundational learning programs for young children',
  'Cultural and value-based education initiatives conducted at preschool',
  'Trust registered under NITI Aayog NGO Darpan portal',
  'Provisional 12A & 80G certifications granted under Income Tax Act',
]

const navItems = [
  {
    label: 'Who We Are', children: [
      { label: 'About Us', to: '/about' },
      { label: 'Our Team', to: '/about#team' },
      { label: 'Financial Documents', to: '/transparency' },
      { label: 'Contact Us', to: '/contact' },
    ]
  },
  {
    label: 'What We Do', children: [
      { label: 'Programs & Campaigns', to: '/programs' },
      { label: 'Events', to: '/events' },
      { label: 'Impact Map', to: '/impact-map' },
      { label: 'Our Stories', to: '/stories' },
    ]
  },
  {
    label: 'How To Empower Us', children: [
      { label: 'Donate Online', to: '/donate' },
      { label: 'Become a Volunteer', to: '/volunteer' },
      { label: 'CSR Partnership', to: '/contact' },
    ]
  },
  {
    label: 'Gallery', children: [
      { label: 'Photo Gallery', to: '/gallery' },
      { label: 'Impact Stories', to: '/stories' },
    ]
  },
  {
    label: 'Login', children: [
      { label: 'Volunteer Login', to: '/dashboard' },
      { label: 'Admin Login', to: '/dashboard' },
    ]
  },
  { label: 'Generate ID Card', to: '/generate-id', plain: true },
  { label: 'Donate Now', to: '/donate', donate: true },
]

/* ── SKM Trust circular emblem — matches the golden mandala in screenshot ── */
function SKMLogo({ size = 64 }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      {/* Outer ring */}
      <circle cx="32" cy="32" r="30" fill="url(#goldRing)" stroke="#8B6508" strokeWidth="1.5"/>
      {/* Inner circle */}
      <circle cx="32" cy="32" r="22" fill="url(#goldInner)" stroke="#c8960c" strokeWidth="0.8"/>
      {/* Petal ring — 8 petals */}
      {[0,45,90,135,180,225,270,315].map((deg, i) => (
        <ellipse key={i} cx="32" cy="13" rx="3.5" ry="7"
          fill="#b8860b" opacity="0.7"
          transform={`rotate(${deg} 32 32)`} />
      ))}
      {/* Lotus inner petals — 8 small */}
      {[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5].map((deg, i) => (
        <ellipse key={i} cx="32" cy="20" rx="2" ry="4.5"
          fill="#f5d87e" opacity="0.8"
          transform={`rotate(${deg} 32 32)`} />
      ))}
      {/* Center sun */}
      <circle cx="32" cy="32" r="8" fill="#f5d87e" stroke="#b8860b" strokeWidth="1"/>
      {/* OM / deity symbol */}
      <text x="32" y="36" textAnchor="middle" fontSize="10" fill="#5a3e00"
        fontWeight="bold" fontFamily="serif" style={{fontFamily:'serif'}}>ॐ</text>
      {/* Bottom text arc — "TRUST" */}
      <path id="btmArc" d="M 12 40 A 22 22 0 0 0 52 40" fill="none"/>
      <text fontSize="5.5" fill="#5a3e00" fontWeight="bold" fontFamily="sans-serif" letterSpacing="1">
        <textPath href="#btmArc" startOffset="12%">S K M TRUST</textPath>
      </text>
      <defs>
        <radialGradient id="goldRing" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#f5d87e"/>
          <stop offset="100%" stopColor="#c8960c"/>
        </radialGradient>
        <radialGradient id="goldInner" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#f9e89a"/>
          <stop offset="100%" stopColor="#d4a017"/>
        </radialGradient>
      </defs>
    </svg>
  )
}

export default function Header() {
  const [openDrop, setOpenDrop] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    const fn = () => setSticky(window.scrollY > 10)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 1000,
      boxShadow: sticky ? '0 2px 20px rgba(0,0,0,0.2)' : '0 1px 4px rgba(0,0,0,0.08)',
    }}>

      {/* ═══════════════════════════════════════════════
          LAYER 1 — Top info bar  (dark navy)
      ═══════════════════════════════════════════════ */}
      <div style={{ background: '#1B3D7A' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', height: 38 }}>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: 4, marginRight: 14 }}>
            {[
              <path key="f1" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>,
              <path key="f2" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>,
              <g key="ig"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="white" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="white"/><circle cx="17.5" cy="6.5" r="1.5" fill="white"/></g>,
              <path key="yt" d="M22.54 6.42a2.78 2.78 0 00-1.94-1.95C18.88 4 12 4 12 4s-6.88 0-8.6.47A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.4 19.53C5.12 20 12 20 12 20s6.88 0 8.6-.47a2.78 2.78 0 001.94-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>,
            ].map((icon, i) => (
              <a key={i} href="#" aria-label="social"
                style={{ width: 26, height: 26, borderRadius: 3, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.28)'}
                onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.15)'}>
                <svg viewBox="0 0 24 24" fill="white" width="13" height="13">{icon}</svg>
              </a>
            ))}
          </div>

          {/* News ticker */}
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <span style={{ background: '#CC2229', color: '#fff', padding: '2px 10px', borderRadius: 3, fontWeight: 700, fontSize: 11, whiteSpace: 'nowrap', letterSpacing: 0.6, textTransform: 'uppercase', flexShrink: 0 }}>
              Latest
            </span>
            <div style={{ overflow: 'hidden', flex: 1 }}>
              <div style={{ display: 'inline-block', whiteSpace: 'nowrap', animation: 'hdrTicker 38s linear infinite', color: 'rgba(255,255,255,0.88)', fontSize: 13 }}>
                {[...tickerItems, ...tickerItems].map((t, i) => (
                  <span key={i} style={{ marginRight: 80 }}>📢 {t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Phone */}
          <a href="tel:+919876543210"
            style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.9)', fontSize: 13, textDecoration: 'none', whiteSpace: 'nowrap', marginLeft: 14, flexShrink: 0 }}>
            <svg viewBox="0 0 24 24" fill="white" width="14" height="14">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.36 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.27 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            +91-98765-43210
          </a>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          LAYER 2 — Brand row  (white)
      ═══════════════════════════════════════════════ */}
      <div style={{ background: '#fff', borderBottom: '1px solid #dde6f4' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '10px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>

          {/* Logo — exact match: circular golden emblem + text */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', flexShrink: 0 }}>
            <SKMLogo size={62} />
            <div style={{ lineHeight: 1.25 }}>
              {/* "SKM Trust" bold navy */}
              <div style={{ fontWeight: 800, fontSize: 18, color: '#1B3D7A', letterSpacing: 0.2 }}>
                SKM Trust
              </div>
              {/* "Education & Charitable Trust" smaller grey */}
              <div style={{ fontSize: 11.5, color: '#666', fontStyle: 'italic' }}>
                Education &amp; Charitable Trust
              </div>
            </div>
          </Link>

          {/* Center — SHREE KANKAI MATAJI */}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{
              fontWeight: 900,
              fontSize: 'clamp(15px, 2.1vw, 26px)',
              color: '#1B3D7A',
              letterSpacing: 2,
              textTransform: 'uppercase',
              lineHeight: 1.2,
            }}>
              SHREE KANKAI MATAJI
            </div>
            <div style={{ fontSize: 12, color: '#555', letterSpacing: 0.4, marginTop: 3 }}>
              EDUCATION &amp; CHARITABLE TRUST &nbsp;|&nbsp; Registered Under Trust Act
            </div>
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <Link to="/volunteer"
              style={{ padding: '9px 18px', border: '1.5px solid #1B3D7A', borderRadius: 4, color: '#1B3D7A', fontWeight: 600, fontSize: 13, textDecoration: 'none', transition: 'all .2s', background: '#fff', whiteSpace: 'nowrap', fontFamily: 'Poppins,sans-serif' }}
              onMouseOver={e => { e.currentTarget.style.background='#1B3D7A'; e.currentTarget.style.color='#fff' }}
              onMouseOut={e => { e.currentTarget.style.background='#fff'; e.currentTarget.style.color='#1B3D7A' }}>
              Apply Membership
            </Link>
            <Link to="/dashboard"
              style={{ padding: '9px 22px', background: '#1B3D7A', borderRadius: 4, color: '#fff', fontWeight: 600, fontSize: 13, textDecoration: 'none', transition: 'background .2s', whiteSpace: 'nowrap' }}
              onMouseOver={e => e.currentTarget.style.background='#142d5e'}
              onMouseOut={e => e.currentTarget.style.background='#1B3D7A'}>
              Login
            </Link>
            <select style={{ padding: '8px 10px', border: '1px solid #d0dcea', borderRadius: 4, fontSize: 13, fontFamily: 'Poppins,sans-serif', background: '#fff', color: '#333', cursor: 'pointer', outline: 'none' }}>
              <option>English</option>
              <option>हिन्दी</option>
              <option>ગુજરાતી</option>
              <option>मराठी</option>
              <option>தமிழ்</option>
            </select>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          LAYER 3 — Navigation  (primary blue)
      ═══════════════════════════════════════════════ */}
      <nav style={{ background: '#1B3D7A', position: 'relative' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Desktop nav links */}
          <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center' }} className="hdr-desk-nav">
            {navItems.map((item, i) => (
              <li key={i} style={{ position: 'relative' }}
                onMouseEnter={() => item.children && setOpenDrop(i)}
                onMouseLeave={() => setOpenDrop(null)}>

                {item.to && !item.children ? (
                  <NavLink to={item.to}
                    style={({ isActive }) => ({
                      display: 'flex', alignItems: 'center',
                      padding: item.donate ? '10px 22px' : '14px 15px',
                      fontSize: 14, fontWeight: item.donate ? 700 : 500,
                      color: '#dce4f4', textDecoration: 'none',
                      background: item.donate ? '#CC2229' : isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
                      borderBottom: isActive && !item.donate ? '3px solid #CC2229' : '3px solid transparent',
                      borderRadius: item.donate ? 4 : 0,
                      margin: item.donate ? '0 0 0 4px' : 0,
                      transition: 'all .2s', whiteSpace: 'nowrap',
                    })}>
                    {item.label}
                  </NavLink>
                ) : (
                  <button style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    padding: '14px 15px', fontSize: 14, fontWeight: 500,
                    color: '#dce4f4',
                    background: openDrop === i ? 'rgba(255,255,255,0.1)' : 'transparent',
                    border: 'none', borderBottom: '3px solid transparent',
                    cursor: 'pointer', fontFamily: 'Poppins,sans-serif', whiteSpace: 'nowrap',
                  }}>
                    {item.label}
                    <ChevronDown size={13} style={{ transition: 'transform .2s', transform: openDrop === i ? 'rotate(180deg)' : 'none' }}/>
                  </button>
                )}

                {/* Dropdown panel */}
                {item.children && openDrop === i && (
                  <ul style={{
                    position: 'absolute', top: '100%', left: 0,
                    background: '#fff', listStyle: 'none', padding: '6px 0',
                    margin: 0, minWidth: 210, zIndex: 500,
                    boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                    borderTop: '3px solid #CC2229',
                    borderRadius: '0 0 6px 6px',
                  }}>
                    {item.children.map((child, j) => (
                      <li key={j}>
                        <Link to={child.to}
                          onClick={() => setOpenDrop(null)}
                          style={{ display: 'block', padding: '9px 20px', fontSize: 13, color: '#333', textDecoration: 'none', transition: 'all .15s' }}
                          onMouseOver={e => { e.currentTarget.style.background='#f0f4ff'; e.currentTarget.style.color='#1B3D7A'; e.currentTarget.style.paddingLeft='24px' }}
                          onMouseOut={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#333'; e.currentTarget.style.paddingLeft='20px' }}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          {/* Hamburger */}
          <button onClick={() => setMobileOpen(o => !o)} className="hdr-hamburger"
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '14px 4px', display: 'none' }}>
            {mobileOpen ? <X size={26}/> : <Menu size={26}/>}
          </button>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div style={{ background: '#0D1B3E', borderTop: '1px solid rgba(255,255,255,0.1)', position: 'absolute', left: 0, right: 0, top: '100%', zIndex: 400, maxHeight: '80vh', overflowY: 'auto' }}>
            {navItems.map((item, i) => (
              <div key={i}>
                {item.to && !item.children ? (
                  <Link to={item.to} onClick={() => setMobileOpen(false)}
                    style={{ display: 'block', padding: '13px 20px', color: '#fff', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.07)', background: item.donate ? '#CC2229' : 'transparent', fontWeight: item.donate ? 700 : 400 }}>
                    {item.label}
                  </Link>
                ) : (
                  <>
                    <button onClick={() => setMobileExpanded(mobileExpanded === i ? null : i)}
                      style={{ width: '100%', padding: '13px 20px', background: 'none', border: 'none', color: '#aabbdd', textAlign: 'left', fontFamily: 'Poppins,sans-serif', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7, borderBottom: '1px solid rgba(255,255,255,0.07)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      {item.label}
                      <ChevronDown size={14} style={{ transform: mobileExpanded === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}/>
                    </button>
                    {mobileExpanded === i && item.children?.map((child, j) => (
                      <Link key={j} to={child.to} onClick={() => setMobileOpen(false)}
                        style={{ display: 'block', padding: '10px 36px', color: '#dce4f4', fontSize: 13, textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        › {child.label}
                      </Link>
                    ))}
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>

      {/* Mobile sticky donate bar */}
      <Link to="/donate" className="hdr-mobile-donate"
        style={{ display: 'none', position: 'fixed', bottom: 0, left: 0, right: 0, background: '#CC2229', color: '#fff', textAlign: 'center', padding: '14px', textDecoration: 'none', fontWeight: 700, fontSize: 15, zIndex: 999 }}>
        💛 Donate Now — Support A Child Today
      </Link>

      <style>{`
        @keyframes hdrTicker { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @media(max-width:960px){
          .hdr-desk-nav { display:none !important; }
          .hdr-hamburger { display:block !important; }
          .hdr-mobile-donate { display:block !important; }
        }
      `}</style>
    </header>
  )
}
