import { useState } from 'react';
import { BrainCircuit } from 'lucide-react';
import './index.css';

export default function Login({ onLogin }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [regNo, setRegNo] = useState('');
  const [otp, setOtp] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (name && regNo) setStep(2);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.length > 0) onLogin({ name, regNo });
  };

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 60; // tilt up to 30deg
    const y = (e.clientY / window.innerHeight - 0.5) * -60;
    setMousePos({ x, y });
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      style={{ position: 'relative', width: '100vw', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}
    >
      {/* Interactive 3D Background Logo */}
      <div 
        className="bg-3d-wrapper" 
        style={{ 
          transform: `translate(-50%, -50%) rotateY(${mousePos.x}deg) rotateX(${mousePos.y}deg)`,
          transition: 'transform 0.15s ease-out'
        }}
      >
        <div className="logo-3d-scene">
           <div className="logo-3d-layer layer-1"><BrainCircuit size={320} /></div>
           <div className="logo-3d-layer layer-2"><BrainCircuit size={320} /></div>
           <div className="logo-3d-layer layer-3"><BrainCircuit size={320} /></div>
           <div className="logo-3d-layer layer-4"><BrainCircuit size={320} /></div>
           <div className="logo-3d-layer layer-5"><BrainCircuit size={320} /></div>
        </div>
      </div>

      {/* Login Dashboard Container */}
      <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', zIndex: 10, position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-sm)' }}>
            <BrainCircuit color="#ec4899" size={48} />
          </div>
          <h2 className="gradient-text" style={{ fontSize: '2.2rem', marginBottom: 'var(--space-xs)' }}>PathWeaver</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome to the Neural Link</p>
        </div>

        {step === 1 ? (
          <form onSubmit={handleSendOtp} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontSize: '0.85rem' }}>Full Name</label>
              <input 
                type="text" 
                className="auth-input" 
                placeholder="Enter your name" 
                value={name}
                onChange={e => setName(e.target.value)}
                required
                style={{ marginBottom: 0 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: 'var(--space-xs)', fontSize: '0.85rem' }}>Registered No.</label>
              <input 
                type="text" 
                className="auth-input" 
                placeholder="e.g. REG-1024" 
                value={regNo}
                onChange={e => setRegNo(e.target.value)}
                required
                style={{ marginBottom: 0 }}
              />
            </div>
            <button type="submit" className="auth-btn">Generate Neural OTP</button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>OTP sent to registered link of <strong style={{color: 'white'}}>{name}</strong></p>
            </div>
            <div>
              <input 
                type="text" 
                className="auth-input" 
                placeholder="0000" 
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                required
                style={{ textAlign: 'center', fontSize: '2rem', letterSpacing: '12px', padding: 'var(--space-sm)', marginBottom: 0 }}
                maxLength={4}
              />
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
              <button 
                type="button" 
                className="auth-btn" 
                style={{ background: 'rgba(255,255,255,0.05)', flex: 1, border: '1px solid rgba(255,255,255,0.1)', boxShadow: 'none' }}
                onClick={() => setStep(1)}
              >
                Back
              </button>
              <button type="submit" className="auth-btn" style={{ flex: 2 }}>Verify & Sync</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
