import { useParams } from 'react-router-dom'
import { CheckCircle, XCircle, Award, Calendar, User } from 'lucide-react'

// Simulated DB lookup
const certDB = {
  'demo-token-1': {
    valid: true,
    recipientName: 'Rahul Kumar',
    certTitle: 'Volunteer Service Certificate',
    eventName: 'Community Awareness Camp 2025',
    issueDate: 'April 10, 2025',
    certNumber: 'NGO-CERT-2025-0042',
    issuedBy: 'NGO Trust Digital Platform',
  },
  'demo-token-2': {
    valid: true,
    recipientName: 'Rahul Kumar',
    certTitle: 'Participation Certificate',
    eventName: 'Skill Development Workshop',
    issueDate: 'March 20, 2025',
    certNumber: 'NGO-CERT-2025-0038',
    issuedBy: 'NGO Trust Digital Platform',
  },
}

export default function VerifyCertificate() {
  const { token } = useParams()
  const cert = certDB[token]

  return (
    <section style={{ minHeight: '80vh', background: '#F7F8FA', display: 'flex', alignItems: 'center', padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: 580, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 13, color: '#888', marginBottom: 6, letterSpacing: 1, textTransform: 'uppercase' }}>Certificate Verification</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#1B3D7A' }}>NGO Trust Digital Platform</h1>
        </div>

        <div style={{
          background: '#fff', borderRadius: 14, overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.1)', border: '1px solid #e8ecf4',
        }}>
          {/* Status bar */}
          <div style={{
            padding: '20px 28px',
            background: cert ? 'linear-gradient(135deg, #28A745, #1e8a38)' : 'linear-gradient(135deg, #CC2229, #a01a1e)',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            {cert ? <CheckCircle size={32} color="#fff" /> : <XCircle size={32} color="#fff" />}
            <div>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: 18 }}>
                {cert ? 'Certificate Verified ✓' : 'Certificate Not Found'}
              </div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>
                {cert ? 'This is an authentic certificate issued by NGO Trust' : 'This token does not match any certificate in our system'}
              </div>
            </div>
          </div>

          <div style={{ padding: '28px' }}>
            {cert ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 24 }}>
                  {[
                    { icon: User, label: 'Recipient Name', value: cert.recipientName },
                    { icon: Award, label: 'Certificate Type', value: cert.certTitle },
                    { icon: Calendar, label: 'Issue Date', value: cert.issueDate },
                    { icon: Award, label: 'Certificate Number', value: cert.certNumber },
                  ].map((item, i) => {
                    const Icon = item.icon
                    return (
                      <div key={i} style={{ background: '#F7F8FA', borderRadius: 8, padding: '14px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 5 }}>
                          <Icon size={14} color="#1B3D7A" />
                          <span style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.label}</span>
                        </div>
                        <div style={{ fontWeight: 700, color: '#1B3D7A', fontSize: 14 }}>{item.value}</div>
                      </div>
                    )
                  })}
                </div>
                <div style={{ background: '#eef8ee', borderRadius: 8, padding: '14px 18px', marginBottom: 20 }}>
                  <div style={{ fontSize: 13, color: '#1e8a38', fontWeight: 600, marginBottom: 3 }}>Event / Program</div>
                  <div style={{ fontSize: 15, color: '#1B3D7A', fontWeight: 700 }}>{cert.eventName}</div>
                  <div style={{ fontSize: 12, color: '#666', marginTop: 4 }}>Issued by: {cert.issuedBy}</div>
                </div>
                <div style={{ textAlign: 'center', fontSize: 12, color: '#888', padding: '12px', background: '#F7F8FA', borderRadius: 8 }}>
                  Verification Token: <code style={{ background: '#e8ecf4', padding: '2px 6px', borderRadius: 3, fontSize: 11 }}>{token}</code>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '30px 20px' }}>
                <XCircle size={48} color="#CC2229" style={{ marginBottom: 16 }} />
                <p style={{ fontSize: 15, color: '#555', marginBottom: 8 }}>
                  The certificate with token <code style={{ background: '#f0e8e8', padding: '2px 6px', borderRadius: 3, fontSize: 12 }}>{token}</code> was not found.
                </p>
                <p style={{ fontSize: 13, color: '#888' }}>
                  If you believe this is an error, please contact us at trust@ngotrust.org
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
