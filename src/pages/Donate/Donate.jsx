import { useState } from 'react'
import PageBanner from '../../components/common/PageBanner'
import SectionHeading from '../../components/common/SectionHeading'
import { CheckCircle, Lock, Heart } from 'lucide-react'
import toast from 'react-hot-toast'

const programs = [
  'General Fund (Where Most Needed)',
  'Foundational Learning Support',
  'Learning Materials Drive',
  'Vocational Skill Development',
  'Women Empowerment Program',
  'Scholarship for Bright Students',
  'Green Community Initiative',
]

const amounts = [500, 1000, 2000, 5000, 10000, 25000]

export default function Donate() {
  const [step, setStep] = useState(1)
  const [program, setProgram] = useState(programs[0])
  const [amount, setAmount] = useState(1000)
  const [custom, setCustom] = useState('')
  const [donor, setDonor] = useState({ name: '', email: '', phone: '', pan: '' })
  const [success, setSuccess] = useState(false)

  const finalAmount = custom ? parseInt(custom) : amount

  const handlePay = (e) => {
    e.preventDefault()
    // Simulate Razorpay flow
    toast.loading('Connecting to payment gateway...', { duration: 1500 })
    setTimeout(() => {
      toast.success('Payment successful! Receipt sent to your email.')
      setSuccess(true)
    }, 2000)
  }

  if (success) {
    return (
      <>
        <PageBanner title="Donate" breadcrumbs={[{ label: 'Donate' }]} />
        <section style={{ padding: '80px 0', background: '#F7F8FA' }}>
          <div className="container" style={{ maxWidth: 560, textAlign: 'center' }}>
            <div style={{ background: '#fff', borderRadius: 14, padding: '50px 40px', boxShadow: '0 4px 30px rgba(0,0,0,0.08)' }}>
              <CheckCircle size={60} color="#28A745" style={{ marginBottom: 20 }} />
              <h2 style={{ fontSize: 26, fontWeight: 800, color: '#1B3D7A', marginBottom: 12 }}>Thank You! 🙏</h2>
              <p style={{ fontSize: 15, color: '#555', marginBottom: 10 }}>
                Your donation of <strong style={{ color: '#CC2229' }}>₹{finalAmount.toLocaleString()}</strong> has been received.
              </p>
              <p style={{ fontSize: 14, color: '#666', marginBottom: 28 }}>
                A receipt and donation certificate have been sent to <strong>{donor.email}</strong>.
              </p>
              <div style={{ background: '#F7F8FA', borderRadius: 10, padding: '20px', marginBottom: 28, fontSize: 13, color: '#555', lineHeight: 1.8 }}>
                <div><strong>Program:</strong> {program}</div>
                <div><strong>Amount:</strong> ₹{finalAmount.toLocaleString()}</div>
                <div><strong>Donor:</strong> {donor.name}</div>
                <div><strong>Transaction ID:</strong> NGO{Date.now()}</div>
              </div>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-blue" onClick={() => { setSuccess(false); setStep(1) }}>Donate Again</button>
                <button className="btn btn-red">Download Receipt</button>
              </div>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageBanner title="Make a Donation" subtitle="Your generosity fuels our mission to transform lives." breadcrumbs={[{ label: 'Donate' }]} />

      <section style={{ padding: '60px 0', background: '#F7F8FA' }}>
        <div className="container" style={{ maxWidth: 700 }}>

          {/* Progress steps */}
          <div style={{ display: 'flex', gap: 0, marginBottom: 40, background: '#fff', borderRadius: 10, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            {[{ n: 1, label: 'Select Program' }, { n: 2, label: 'Donor Details' }, { n: 3, label: 'Payment' }].map(s => (
              <div key={s.n} style={{
                flex: 1, textAlign: 'center', padding: '14px',
                background: step === s.n ? '#1B3D7A' : step > s.n ? '#28A745' : '#fff',
                color: step >= s.n ? '#fff' : '#888',
                fontSize: 13, fontWeight: step === s.n ? 700 : 400,
                borderRight: '1px solid #e8ecf4',
              }}>
                <span style={{ marginRight: 6 }}>{step > s.n ? '✓' : s.n}</span>{s.label}
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', borderRadius: 12, padding: '36px 32px', boxShadow: '0 2px 20px rgba(0,0,0,0.06)' }}>

            {/* Step 1 */}
            {step === 1 && (
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1B3D7A', marginBottom: 24 }}>Choose Program & Amount</h3>
                <div style={{ marginBottom: 20 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 8 }}>Select Program *</label>
                  <select value={program} onChange={e => setProgram(e.target.value)}
                    style={{ width: '100%', padding: '11px 12px', border: '1px solid #d8e0f0', borderRadius: 5, fontSize: 13, fontFamily: 'Poppins, sans-serif', outline: 'none', background: '#fff' }}>
                    {programs.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 10 }}>Select Amount (₹) *</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
                    {amounts.map(a => (
                      <button key={a} onClick={() => { setAmount(a); setCustom('') }}
                        style={{
                          padding: '12px', borderRadius: 6, border: '2px solid',
                          borderColor: amount === a && !custom ? '#1B3D7A' : '#e0e8f0',
                          background: amount === a && !custom ? '#1B3D7A' : '#fff',
                          color: amount === a && !custom ? '#fff' : '#333',
                          fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'Poppins, sans-serif',
                        }}>
                        ₹{a.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <input type="number" placeholder="Enter custom amount (₹)"
                    value={custom} onChange={e => { setCustom(e.target.value); setAmount(0) }}
                    style={{ width: '100%', padding: '11px 12px', border: '2px solid', borderColor: custom ? '#1B3D7A' : '#e0e8f0', borderRadius: 5, fontSize: 14, fontFamily: 'Poppins, sans-serif', outline: 'none' }} />
                </div>
                <div style={{ background: '#eef2ff', borderRadius: 8, padding: '12px 16px', fontSize: 13, color: '#1B3D7A', marginBottom: 24, display: 'flex', gap: 8 }}>
                  <Lock size={14} style={{ marginTop: 1 }} />
                  <span>Donations are eligible for 80G tax deduction. PAN required for receipts above ₹2,000.</span>
                </div>
                <button onClick={() => setStep(2)} className="btn btn-red" style={{ width: '100%', padding: '13px', fontSize: 15, fontWeight: 700 }}
                  disabled={!finalAmount || finalAmount < 10}>
                  Continue →
                </button>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1B3D7A', marginBottom: 24 }}>Your Details</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }} className="form-grid">
                  {[
                    { id: 'name', label: 'Full Name *', ph: 'Your full name', type: 'text' },
                    { id: 'email', label: 'Email Address *', ph: 'your@email.com', type: 'email' },
                    { id: 'phone', label: 'Phone Number *', ph: '+91 XXXXX XXXXX', type: 'tel' },
                    { id: 'pan', label: 'PAN Number (for 80G receipt)', ph: 'ABCDE1234F', type: 'text' },
                  ].map(f => (
                    <div key={f.id}>
                      <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 5 }}>{f.label}</label>
                      <input type={f.type} placeholder={f.ph}
                        value={donor[f.id]} onChange={e => setDonor({ ...donor, [f.id]: e.target.value })}
                        required={f.id !== 'pan'}
                        style={{ width: '100%', padding: '10px 12px', border: '1px solid #d8e0f0', borderRadius: 5, fontSize: 13, fontFamily: 'Poppins, sans-serif', outline: 'none' }} />
                    </div>
                  ))}
                </div>
                <div style={{ background: '#F7F8FA', borderRadius: 8, padding: '16px', marginBottom: 24, fontSize: 13 }}>
                  <div style={{ fontWeight: 700, color: '#1B3D7A', marginBottom: 8 }}>Donation Summary</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>Program</span><strong>{program}</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid #e0e8f0', fontWeight: 700, fontSize: 15, color: '#CC2229' }}>
                    <span>Total</span><span>₹{finalAmount.toLocaleString()}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <button onClick={() => setStep(1)} className="btn" style={{ background: '#F7F8FA', color: '#333', border: '1px solid #e0e0e0', flex: '0 0 auto' }}>← Back</button>
                  <button onClick={() => donor.name && donor.email && donor.phone && setStep(3)} className="btn btn-red" style={{ flex: 1, padding: '12px', fontWeight: 700 }}>
                    Proceed to Payment →
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1B3D7A', marginBottom: 24 }}>Secure Payment</h3>
                <div style={{ background: '#eef2ff', borderRadius: 8, padding: '16px', marginBottom: 24, fontSize: 13, color: '#1B3D7A' }}>
                  <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 15 }}>Order Summary</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>Program:</span><span style={{ fontWeight: 600 }}>{program}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}><span>Donor:</span><span>{donor.name}</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 17, color: '#CC2229', borderTop: '1px solid #d8e2ff', paddingTop: 8, marginTop: 8 }}>
                    <span>Total</span><span>₹{finalAmount.toLocaleString()}</span>
                  </div>
                </div>

                <div style={{ background: '#F7F8FA', borderRadius: 10, padding: '24px', marginBottom: 24 }}>
                  <p style={{ fontSize: 14, color: '#555', textAlign: 'center', marginBottom: 20, fontWeight: 600 }}>
                    🔒 Secure Payment via Razorpay
                  </p>
                  <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
                    {['UPI', 'Net Banking', 'Credit Card', 'Debit Card'].map(m => (
                      <span key={m} style={{ background: '#fff', border: '1px solid #d8e0f0', padding: '6px 14px', borderRadius: 5, fontSize: 12, fontWeight: 600, color: '#555' }}>{m}</span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <button onClick={() => setStep(2)} className="btn" style={{ background: '#F7F8FA', color: '#333', border: '1px solid #e0e0e0' }}>← Back</button>
                  <button onClick={handlePay} className="btn btn-red" style={{ flex: 1, padding: '13px', fontSize: 15, fontWeight: 700 }}>
                    <Heart size={16} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                    Pay ₹{finalAmount.toLocaleString()} →
                  </button>
                </div>
                <p style={{ fontSize: 11, color: '#888', textAlign: 'center', marginTop: 14 }}>
                  Your payment is encrypted and secure. NGO Trust is 80G certified.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      <style>{`@media (max-width: 600px) { .form-grid { grid-template-columns: 1fr !important; } }`}</style>
    </>
  )
}
