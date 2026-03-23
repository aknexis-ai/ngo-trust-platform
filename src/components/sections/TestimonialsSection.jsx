import { useState } from 'react'

const testimonials = [
  { initials:'RK', name:'Rahul Kumar', role:'Scholarship Beneficiary, Bihar', text:'NGO Trust changed the trajectory of my life. The scholarship program gave me access to education I could never have afforded. I am now a software engineer and deeply grateful for their support.' },
  { initials:'PS', name:'Priya Sharma', role:'CSR Head, TechCorp India', text:'As a CSR partner, we were impressed by the transparency and impact reporting of NGO Trust. Their ground-level execution is exceptional and the documentation for compliance is thorough.' },
  { initials:'AM', name:'Arjun Mehta', role:'Volunteer, Mumbai', text:'Volunteering with NGO Trust for two years has been the most fulfilling experience of my life. The organization is professional, mission-driven, and deeply committed to real change.' },
  { initials:'SB', name:'Sunita Bai', role:'Program Beneficiary, Rajasthan', text:'The women\'s skill development program gave me the confidence and training to start my own business. I now employ five women from my village. NGO Trust made this possible.' },
  { initials:'DP', name:'Dinesh Patel', role:'Regular Donor, Gujarat', text:'We have been donating to NGO Trust for 5 years. The detailed annual reports and field visit experiences have built our complete trust in how funds are utilized for maximum impact.' },
]

export default function TestimonialsSection() {
  const [idx, setIdx] = useState(0)
  const cur = testimonials[idx]

  return (
    <section style={{ padding: '60px 0', background: '#fff' }}>
      <div className="container">
        <div className="section-heading">
          <h2>What People Say About Us</h2>
          <div className="bar" />
          <p>Voices from our beneficiaries, volunteers and partners who have experienced the NGO Trust impact.</p>
        </div>

        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ color: '#f5a623', fontSize: 22, marginBottom: 18, letterSpacing: 3 }}>★★★★★</div>
          <p style={{ fontSize: 16, color: '#333', lineHeight: 1.85, fontStyle: 'italic', marginBottom: 28, minHeight: 96 }}>
            "{cur.text}"
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#1B3D7A', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>
              {cur.initials}
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontWeight: 700, color: '#1B3D7A', fontSize: 15 }}>{cur.name}</div>
              <div style={{ fontSize: 13, color: '#888' }}>{cur.role}</div>
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 28 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)}
                style={{ width: i === idx ? 24 : 8, height: 8, borderRadius: 20, border: 'none', background: i === idx ? '#CC2229' : '#d0d8e8', cursor: 'pointer', padding: 0, transition: 'all .3s' }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
