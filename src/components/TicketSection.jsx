import React, { useState } from 'react';
import { Ticket, CheckCircle2, Sparkles, Mail } from 'lucide-react';
import { playWebShooterSound } from '../soundFx';

export default function TicketSection({ soundEnabled }) {
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState('IMAX 3D');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    if (soundEnabled) playWebShooterSound();
    setSubmitted(true);
  };

  return (
    <section
      id="tickets"
      style={{
        padding: '20px 24px',
        maxWidth: '1000px',
        margin: '0 auto',
        position: 'relative',
      }}
    >
      <div
        className="glass-card"
        style={{
          padding: '40px 32px',
          background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(229, 9, 20, 0.25))',
          border: '2px solid rgba(229, 9, 20, 0.5)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glow corner accent */}
        <div
          style={{
            position: 'absolute',
            top: '-50px',
            right: '-50px',
            width: '180px',
            height: '180px',
            background: 'radial-gradient(circle, #E50914 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#FFD700',
              fontWeight: '700',
              fontSize: '12px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            <Ticket size={16} /> Pre-Sale Priority Access
          </div>

          <h2
            className="font-bebas"
            style={{
              fontSize: 'clamp(32px, 5vw, 54px)',
              lineHeight: 1,
              color: '#FFF',
              marginBottom: '12px',
            }}
          >
            BE THE FIRST TO <span className="gradient-text-marvel">GET TICKETS</span>
          </h2>

          <p style={{ color: '#CBD5E1', fontSize: '15px', marginBottom: '28px', lineHeight: 1.6 }}>
            Sign up now for instant notification when pre-sale tickets go live for <strong style={{ color: '#FFF' }}>Spider-Man: Brand New Day</strong> on <strong style={{ color: '#00F2FE' }}>July 31, 2026</strong>.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Theater Format Selection */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                {['IMAX 3D', 'DOLBY CINEMA', '4DX LASER', 'STANDARD 2D'].map((fmt) => (
                  <button
                    type="button"
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    style={{
                      padding: '8px 18px',
                      borderRadius: '20px',
                      background: format === fmt ? '#E50914' : 'rgba(255,255,255,0.06)',
                      border: format === fmt ? '1px solid #FF1E27' : '1px solid rgba(255,255,255,0.1)',
                      color: format === fmt ? '#FFF' : '#94A3B8',
                      fontSize: '12px',
                      fontWeight: '800',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {fmt}
                  </button>
                ))}
              </div>

              {/* Email Input & Submit */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                <div style={{ position: 'relative', flex: '1', minWidth: '280px', maxWidth: '400px' }}>
                  <Mail
                    size={18}
                    color="#94A3B8"
                    style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '14px 16px 14px 48px',
                      borderRadius: '30px',
                      background: 'rgba(7, 9, 19, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: '#FFF',
                      fontSize: '14px',
                      outline: 'none',
                    }}
                  />
                </div>

                <button type="submit" className="btn-marvel-primary">
                  <Sparkles size={16} /> SIGN UP FOR TICKET ALERT
                </button>
              </div>
            </form>
          ) : (
            <div
              style={{
                padding: '20px',
                borderRadius: '16px',
                background: 'rgba(34, 197, 94, 0.12)',
                border: '1px solid rgba(34, 197, 94, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                color: '#4ADE80',
                fontWeight: '700',
                fontSize: '15px',
              }}
            >
              <CheckCircle2 size={22} color="#4ADE80" />
              <span>YOU ARE ON THE VIP SPIDER-MAN TICKET LIST! ({format})</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
