import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageBanner from '../../components/common/PageBanner'
import { Download, Award, CreditCard, Calendar, CheckCircle, Clock, Eye } from 'lucide-react'
import toast from 'react-hot-toast'

const user = { name: 'Rahul Kumar', email: 'rahul@example.com', role: 'Volunteer', volunteerId: 'VL-2025-0042', joinDate: 'March 2025' }

const donations = [
  { id: 1, program: 'Foundational Learning Support', amount: 2000, date: 'April 10, 2025', status: 'completed', txId: 'NGO1713758342' },
  { id: 2, program: 'Educate a Child', amount: 1000, date: 'March 15, 2025', status: 'completed', txId: 'NGO1711235824' },
  { id: 3, program: 'Women Empowerment Program', amount: 5000, date: 'February 2, 2025', status: 'completed', txId: 'NGO1706900522' },
]

const certificates = [
  { id: 1, title: 'Volunteer Service Certificate', event: 'Community Awareness Camp 2025', date: 'April 10, 2025', token: 'demo-token-1', issued: true },
  { id: 2, title: 'Participation Certificate', event: 'Skill Development Workshop', date: 'March 20, 2025', token: 'demo-token-2', issued: true },
  { id: 3, title: 'Event Certificate', event: 'Annual General Meeting 2025', date: 'March 30, 2025', token: null, issued: false },
]

const events = [
  { id: 1, title: 'Community Awareness Camp', date: 'April 8, 2025', status: 'attended' },
  { id: 2, title: 'Skill Development Workshop', date: 'March 20, 2025', status: 'attended' },
  { id: 3, title: 'Volunteer Orientation', date: 'April 25, 2025', status: 'registered' },
]

const tabs = ['Overview', 'Donations', 'Certificates', 'Events', 'ID Card']

export default function Dashboard() {
  const [tab, setTab] = useState('Overview')

  const handleDownloadPDF = (type, name) => {
    toast.success(`Generating ${type} PDF... Download will start shortly.`)
  }

  return (
    <>
      <PageBanner title="My Dashboard" subtitle="Manage your donations, certificates, and volunteer activities." breadcrumbs={[{ label: 'Dashboard' }]} />

      <section style={{ padding: '40px 0 60px', background: '#F7F8FA' }}>
        <div className="container">
          {/* Profile card */}
          <div style={{
            background: 'linear-gradient(135deg, #1B3D7A 0%, #0D1B3E 100%)',
            borderRadius: 12, padding: '28px 32px', marginBottom: 30,
            display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap',
          }}>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 26, border: '3px solid rgba(255,255,255,0.3)', flexShrink: 0 }}>
              {user.name.charAt(0)}
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ color: '#fff', fontWeight: 800, fontSize: 20, marginBottom: 4 }}>{user.name}</h2>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{user.email}</div>
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {[
                { label: 'Role', value: user.role },
                { label: 'Volunteer ID', value: user.volunteerId },
                { label: 'Member Since', value: user.joinDate },
              ].map((item, i) => (
                <div key={i} style={{ textAlign: 'center', padding: '10px 16px', background: 'rgba(255,255,255,0.1)', borderRadius: 8 }}>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.label}</div>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 0, background: '#fff', borderRadius: 10, overflow: 'hidden', marginBottom: 28, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', flexWrap: 'wrap' }}>
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{
                  flex: 1, padding: '14px 10px', border: 'none', cursor: 'pointer',
                  background: tab === t ? '#1B3D7A' : '#fff',
                  color: tab === t ? '#fff' : '#555',
                  fontSize: 13, fontWeight: tab === t ? 700 : 400,
                  borderRight: '1px solid #f0f2f8', fontFamily: 'Poppins, sans-serif',
                  transition: 'all 0.2s', minWidth: 80,
                }}>
                {t}
              </button>
            ))}
          </div>

          {/* Overview */}
          {tab === 'Overview' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 18, marginBottom: 28 }}>
                {[
                  { icon: CreditCard, label: 'Total Donated', value: '₹8,000', color: '#1B3D7A' },
                  { icon: Award, label: 'Certificates', value: '2 Issued', color: '#28A745' },
                  { icon: Calendar, label: 'Events Attended', value: '2 Events', color: '#CC2229' },
                  { icon: CheckCircle, label: 'Volunteer Status', value: 'Active', color: '#f5a623' },
                ].map((stat, i) => {
                  const Icon = stat.icon
                  return (
                    <div key={i} style={{ background: '#fff', borderRadius: 10, padding: '20px', border: '1px solid #e8ecf4', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{ width: 46, height: 46, borderRadius: '50%', background: `${stat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={20} color={stat.color} />
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: '#888' }}>{stat.label}</div>
                        <div style={{ fontSize: 18, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
              <div style={{ background: '#fff', borderRadius: 10, padding: '24px', border: '1px solid #e8ecf4', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <h4 style={{ fontWeight: 700, color: '#1B3D7A', marginBottom: 16 }}>Quick Actions</h4>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                  {[
                    { label: '🪪 Download ID Card', action: () => { setTab('ID Card') } },
                    { label: '🏆 View Certificates', action: () => { setTab('Certificates') } },
                    { label: '❤️ Donate Again', to: '/donate' },
                    { label: '📅 Register for Event', to: '/events' },
                  ].map((btn, i) => btn.to ? (
                    <Link key={i} to={btn.to} className="btn btn-blue" style={{ fontSize: 13 }}>{btn.label}</Link>
                  ) : (
                    <button key={i} onClick={btn.action} className="btn btn-blue" style={{ fontSize: 13 }}>{btn.label}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Donations */}
          {tab === 'Donations' && (
            <div style={{ background: '#fff', borderRadius: 10, overflow: 'hidden', border: '1px solid #e8ecf4', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div style={{ padding: '18px 22px', borderBottom: '1px solid #f0f2f8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontWeight: 700, color: '#1B3D7A' }}>Donation History</h4>
                <span style={{ fontSize: 13, color: '#888' }}>Total: ₹8,000</span>
              </div>
              {donations.map((d, i) => (
                <div key={d.id} style={{ padding: '16px 22px', borderBottom: i < donations.length - 1 ? '1px solid #f0f2f8' : 'none', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#eef8ee', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CheckCircle size={18} color="#28A745" />
                  </div>
                  <div style={{ flex: 1, minWidth: 160 }}>
                    <div style={{ fontWeight: 600, color: '#1B3D7A', fontSize: 14 }}>{d.program}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{d.date} · Tx: {d.txId}</div>
                  </div>
                  <div style={{ fontWeight: 800, color: '#28A745', fontSize: 16 }}>₹{d.amount.toLocaleString()}</div>
                  <button onClick={() => handleDownloadPDF('Donation Receipt', d.program)} className="btn btn-blue" style={{ fontSize: 12, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Download size={12} /> Receipt
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Certificates */}
          {tab === 'Certificates' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {certificates.map(cert => (
                <div key={cert.id} style={{
                  background: '#fff', borderRadius: 10, padding: '20px 22px',
                  border: `1px solid ${cert.issued ? '#e8ecf4' : '#f0e8e8'}`,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap',
                }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: cert.issued ? '#eef8ee' : '#fef0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Award size={22} color={cert.issued ? '#28A745' : '#CC2229'} />
                  </div>
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <div style={{ fontWeight: 700, color: '#1B3D7A', fontSize: 15 }}>{cert.title}</div>
                    <div style={{ fontSize: 13, color: '#666', marginTop: 2 }}>{cert.event}</div>
                    <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{cert.date}</div>
                  </div>
                  <span style={{
                    fontSize: 12, padding: '4px 12px', borderRadius: 20, fontWeight: 600,
                    background: cert.issued ? '#eef8ee' : '#fef0f0',
                    color: cert.issued ? '#28A745' : '#CC2229',
                  }}>
                    {cert.issued ? '✓ Issued' : '⏳ Pending'}
                  </span>
                  {cert.issued && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <Link to={`/verify/${cert.token}`} className="btn" style={{ fontSize: 12, padding: '6px 12px', background: '#F7F8FA', color: '#555', border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <Eye size={12} /> Verify
                      </Link>
                      <button onClick={() => handleDownloadPDF('Certificate', cert.title)} className="btn btn-red" style={{ fontSize: 12, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 5 }}>
                        <Download size={12} /> Download PDF
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Events */}
          {tab === 'Events' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {events.map(ev => (
                <div key={ev.id} style={{
                  background: '#fff', borderRadius: 10, padding: '18px 22px',
                  border: '1px solid #e8ecf4', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap',
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: ev.status === 'attended' ? '#eef8ee' : '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Calendar size={20} color={ev.status === 'attended' ? '#28A745' : '#1B3D7A'} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, color: '#1B3D7A', fontSize: 14 }}>{ev.title}</div>
                    <div style={{ fontSize: 12, color: '#888' }}>{ev.date}</div>
                  </div>
                  <span style={{
                    fontSize: 12, padding: '4px 12px', borderRadius: 20, fontWeight: 600,
                    background: ev.status === 'attended' ? '#eef8ee' : '#eef2ff',
                    color: ev.status === 'attended' ? '#28A745' : '#1B3D7A',
                  }}>
                    {ev.status === 'attended' ? '✓ Attended' : '📅 Registered'}
                  </span>
                </div>
              ))}
              <Link to="/events" className="btn btn-blue" style={{ alignSelf: 'flex-start' }}>Browse More Events →</Link>
            </div>
          )}

          {/* ID Card */}
          {tab === 'ID Card' && (
            <div style={{ maxWidth: 520, margin: '0 auto' }}>
              {/* ID Card Preview */}
              <div style={{
                background: 'linear-gradient(135deg, #1B3D7A 0%, #0D1B3E 100%)',
                borderRadius: 14, overflow: 'hidden', boxShadow: '0 8px 40px rgba(0,0,0,0.2)',
                marginBottom: 24,
              }}>
                {/* Header stripe */}
                <div style={{ background: '#CC2229', padding: '10px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ color: '#fff', fontWeight: 800, fontSize: 13 }}>NGO TRUST DIGITAL PLATFORM</div>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 10 }}>VOLUNTEER ID CARD</div>
                </div>
                <div style={{ padding: '24px 24px 20px', display: 'flex', gap: 20, alignItems: 'center' }}>
                  {/* Photo placeholder */}
                  <div style={{ width: 80, height: 90, borderRadius: 8, background: 'rgba(255,255,255,0.15)', border: '2px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: '#fff', fontWeight: 800, fontSize: 28 }}>{user.name.charAt(0)}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: '#fff', fontWeight: 800, fontSize: 18, marginBottom: 4 }}>{user.name}</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginBottom: 8 }}>{user.role}</div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      {[
                        { label: 'ID', value: user.volunteerId },
                        { label: 'Since', value: user.joinDate },
                        { label: 'Email', value: user.email },
                      ].map((f, i) => (
                        <div key={i} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 6, padding: '6px 10px' }}>
                          <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>{f.label}</div>
                          <div style={{ color: '#fff', fontSize: 11, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* QR area */}
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ background: '#fff', width: 48, height: 48, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>⬛</div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10, textAlign: 'right' }}>
                    <div>Valid Until: December 2025</div>
                    <div>Verified by NGO Trust Digital Platform</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => handleDownloadPDF('ID Card', user.name)} className="btn btn-red" style={{ padding: '12px 28px', fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Download size={16} /> Download ID Card (PDF)
                </button>
                <Link to="/generate-id" className="btn btn-blue" style={{ padding: '12px 24px', fontSize: 14 }}>
                  Generate from Form →
                </Link>
              </div>
              <p style={{ textAlign: 'center', fontSize: 12, color: '#888', marginTop: 14 }}>
                The ID card PDF is generated dynamically and stored temporarily. Not permanently saved.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
