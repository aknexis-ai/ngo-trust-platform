import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ background: '#0D1B3E', color: '#8899bb' }}>
      <div className="container" style={{ padding: '50px 20px 30px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 36 }}>

          {/* Col 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              {/* Mini golden emblem */}
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'radial-gradient(circle at 40% 35%,#f5d87e,#c8960c)', border: '2px solid #b8860b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 14, color: '#5a3e00', fontWeight: 900, fontFamily: 'serif' }}>ॐ</span>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: '#fff', lineHeight: 1.2 }}>SKM Trust</div>
                <div style={{ fontSize: 11, color: '#6677aa', fontStyle: 'italic' }}>Education &amp; Charitable Trust</div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.75, color: '#6677aa' }}>
              Shree Kankai Mataji Education &amp; Charitable Trust — a Government Recognized NGO committed to transforming lives through Education, Child Development, and Social Welfare since 2023.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 16, paddingBottom: 8, borderBottom: '2px solid #1B3D7A' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[['Home', '/'], ['About Us', '/about'], ['Programs', '/programs'], ['Donate', '/donate'], ['Volunteer', '/volunteer'], ['Contact', '/contact']].map(([l, t], i) => (
                <li key={i} style={{ marginBottom: 8 }}>
                  <Link to={t} style={{ color: '#6677aa', textDecoration: 'none', fontSize: 13 }}
                    onMouseOver={e => e.target.style.color = '#fff'} onMouseOut={e => e.target.style.color = '#6677aa'}>
                    › {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Important Links */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 16, paddingBottom: 8, borderBottom: '2px solid #1B3D7A' }}>Important Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {[['Verify Certificate', '/verify/demo'], ['Generate ID Card', '/generate-id'], ['My Dashboard', '/dashboard'], ['Impact Map', '/impact-map'], ['Annual Reports', '/transparency'], ['Photo Gallery', '/gallery']].map(([l, t], i) => (
                <li key={i} style={{ marginBottom: 8 }}>
                  <Link to={t} style={{ color: '#6677aa', textDecoration: 'none', fontSize: 13 }}
                    onMouseOver={e => e.target.style.color = '#fff'} onMouseOut={e => e.target.style.color = '#6677aa'}>
                    › {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Registration details */}
          <div>
            <h4 style={{ color: '#fff', fontWeight: 700, fontSize: 14, marginBottom: 16, paddingBottom: 8, borderBottom: '2px solid #1B3D7A' }}>Registration Details</h4>
            {[
              ['PAN Number', 'ABLTS8056L'],
              ['12A Certificate', 'Approved — No. ABLTS8056LE20251'],
              ['80G Certificate', 'Approved — No. ABLTS8056LF20251'],
              ['FCRA Registration', 'Reg. No. 231650123'],
              ['Email', 'skmectrustalindra@gmail.com'],
              ['Phone', '+91-98765-43210'],
            ].map(([l, v], i) => (
              <div key={i} style={{ marginBottom: 9 }}>
                <strong style={{ color: '#aabbdd', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5, display: 'block' }}>{l}</strong>
                <span style={{ fontSize: 12, color: '#6677aa' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,.07)', padding: '16px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 12, color: '#445577' }}>
            © {new Date().getFullYear()} <Link to="/" style={{ color: '#6677aa', textDecoration: 'none' }}>Shree Kankai Mataji Education &amp; Charitable Trust</Link>. All Rights Reserved. | Registered Under Trust Act
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {['#1B3D7A', '#CC2229', '#28A745', '#f5a623'].map((c, i) => (
              <a key={i} href="#" style={{ width: 28, height: 28, borderRadius: 4, background: 'rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,.2)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,.07)'}>
                <svg viewBox="0 0 24 24" fill="white" width="13" height="13">
                  <path d={i === 0 || i === 1 ? 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' : i === 2 ? 'M22.54 6.42a2.78 2.78 0 00-1.94-1.95C18.88 4 12 4 12 4s-6.88 0-8.6.47A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.4 19.53C5.12 20 12 20 12 20s6.88 0 8.6-.47a2.78 2.78 0 001.94-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z' : 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z'} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
