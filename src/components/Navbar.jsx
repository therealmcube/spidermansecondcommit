import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Shield, Film, Sparkles, Crosshair, Users, Ticket } from 'lucide-react';
import { playUIClickSound, playWebShooterSound } from '../soundFx';

export default function Navbar({ soundEnabled, setSoundEnabled }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    if (soundEnabled) playUIClickSound();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) playWebShooterSound();
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: scrolled ? '14px 40px' : '22px 40px',
        background: scrolled
          ? 'rgba(7, 9, 19, 0.88)'
          : 'linear-gradient(to bottom, rgba(7, 9, 19, 0.95), rgba(7, 9, 19, 0))',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(229, 9, 20, 0.25)' : '1px solid transparent',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {/* Brand Logo */}
      <div
        onClick={() => handleNavClick('hero')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #E50914 30%, #070913 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(229, 9, 20, 0.6)',
            border: '1px solid #FF1E27',
          }}
        >
          {/* Spider SVG Icon */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2v20M12 6L7 2M12 6l5-4M12 18l-5 4M12 18l5 4M4 10l8 2 8-2M4 14l8-2 8 2" />
          </svg>
        </div>
        <div>
          <span
            className="font-bebas"
            style={{
              fontSize: '24px',
              color: '#FFF',
              letterSpacing: '1.5px',
              display: 'block',
              lineHeight: 1,
            }}
          >
            SPIDER-MAN
          </span>
          <span
            style={{
              fontSize: '10px',
              color: '#00F2FE',
              fontWeight: '700',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            BRAND NEW DAY
          </span>
        </div>
      </div>

      {/* Desktop Links */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        <button
          onClick={() => handleNavClick('synopsis')}
          style={{ background: 'none', border: 'none', color: '#CBD5E1', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Film size={15} color="#E50914" /> Storyline
        </button>
        <button
          onClick={() => handleNavClick('suitlab')}
          style={{ background: 'none', border: 'none', color: '#CBD5E1', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Shield size={15} color="#00F2FE" /> Suit Lab
        </button>
        <button
          onClick={() => handleNavClick('cast')}
          style={{ background: 'none', border: 'none', color: '#CBD5E1', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Users size={15} color="#FFD700" /> Cast & Crew
        </button>
        <button
          onClick={() => handleNavClick('webgame')}
          style={{ background: 'none', border: 'none', color: '#CBD5E1', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Crosshair size={15} color="#E50914" /> Target Game
        </button>
        <button
          onClick={() => handleNavClick('media')}
          style={{ background: 'none', border: 'none', color: '#CBD5E1', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <Sparkles size={15} color="#00F2FE" /> Trailers
        </button>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Sound Toggle */}
        <button
          onClick={toggleSound}
          title={soundEnabled ? 'Disable Web Shooter Audio' : 'Enable Web Shooter Audio'}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: soundEnabled ? '#00F2FE' : '#94A3B8',
            padding: '10px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
          }}
        >
          {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        {/* Ticket Action Button */}
        <button
          onClick={() => handleNavClick('tickets')}
          className="btn-marvel-primary"
          style={{ padding: '10px 20px', fontSize: '13px' }}
        >
          <Ticket size={16} /> Get Tickets
        </button>
      </div>
    </nav>
  );
}
