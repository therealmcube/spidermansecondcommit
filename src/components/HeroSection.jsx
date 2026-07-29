import React, { useState, useEffect } from 'react';
import { Play, Calendar, ShieldAlert, Sparkles, ChevronDown, Image } from 'lucide-react';
import WebCanvas from './WebCanvas';
import { playWebShooterSound, playUIClickSound } from '../soundFx';

export default function HeroSection({ soundEnabled, onOpenTrailer }) {
  const targetDate = new Date('2026-07-31T00:00:00').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [activePoster, setActivePoster] = useState(0);

  const posters = [
    {
      id: 1,
      src: '/cast/poster1.jpg',
      fallback: 'https://cdn.marvel.com/content/2x/spidermanbrandnewday_lob_mas_mob_02.webp',
      title: 'Vigilante Suit Close-Up Teaser',
      tag: 'OFFICIAL TEASER 1',
    },
    {
      id: 2,
      src: '/cast/poster2.jpg',
      fallback: 'https://cdn.marvel.com/content/2x/spidermanbrandnewday_lob_crd_02.jpg',
      title: 'NYC Skyline & Lens Reflection',
      tag: 'OFFICIAL TEASER 2',
    },
  ];

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleWatchTrailer = () => {
    if (soundEnabled) playWebShooterSound();
    onOpenTrailer();
  };

  const handleExploreClick = () => {
    if (soundEnabled) playUIClickSound();
    const elem = document.getElementById('synopsis');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 24px 60px',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Poster Visual Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(${posters[activePoster].src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          filter: 'blur(12px) contrast(120%)',
          transform: 'scale(1.05)',
          transition: 'background-image 0.8s ease-in-out',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Dynamic Interactive Spider Web Canvas Background */}
      <WebCanvas />

      {/* Hero Ambient Background Gradients */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '650px',
          height: '650px',
          background: 'radial-gradient(circle, rgba(229, 9, 20, 0.3) 0%, rgba(10, 132, 255, 0.15) 50%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {/* Left Hero Details */}
        <div style={{ textAlign: 'left' }}>
          {/* Studio Branding */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '6px 18px',
              borderRadius: '20px',
              background: 'rgba(229, 9, 20, 0.15)',
              border: '1px solid rgba(229, 9, 20, 0.4)',
              marginBottom: '20px',
              boxShadow: '0 0 20px rgba(229, 9, 20, 0.2)',
            }}
          >
            <span style={{ fontWeight: '800', color: '#E50914', letterSpacing: '2px', fontSize: '12px' }}>MARVEL STUDIOS</span>
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
            <span style={{ fontWeight: '700', color: '#94A3B8', letterSpacing: '1px', fontSize: '12px' }}>SONY PICTURES</span>
          </div>

          {/* Main Title */}
          <h1
            className="font-bebas"
            style={{
              fontSize: 'clamp(52px, 7.5vw, 96px)',
              lineHeight: 0.95,
              letterSpacing: '2px',
              marginBottom: '16px',
              textTransform: 'uppercase',
            }}
          >
            SPIDER-MAN
            <br />
            <span
              className="gradient-text-marvel glow-text-red"
              style={{ display: 'block', marginTop: '6px' }}
            >
              BRAND NEW DAY
            </span>
          </h1>

          {/* Tagline */}
          <p
            style={{
              fontSize: 'clamp(15px, 1.8vw, 19px)',
              color: '#CBD5E1',
              marginBottom: '32px',
              fontWeight: '400',
              lineHeight: 1.6,
            }}
          >
            A world that forgot Peter Parker. A city facing an invisible threat.
            A transformation that changes Spider-Man forever.
          </p>

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '40px',
            }}
          >
            <button onClick={handleWatchTrailer} className="btn-marvel-primary">
              <Play size={18} fill="#FFF" /> Watch Official Teaser
            </button>
            <button onClick={handleExploreClick} className="btn-marvel-secondary">
              <Sparkles size={18} /> Explore Storyline
            </button>
          </div>

          {/* Live Countdown Timer to July 31, 2026 */}
          <div
            className="glass-card"
            style={{
              padding: '20px 24px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#00F2FE',
                fontWeight: '700',
                fontSize: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1.5px',
                marginBottom: '12px',
              }}
            >
              <Calendar size={15} /> Swinging Into Theaters July 31, 2026
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
              }}
            >
              {[
                { label: 'DAYS', value: timeLeft.days },
                { label: 'HOURS', value: timeLeft.hours },
                { label: 'MINUTES', value: timeLeft.minutes },
                { label: 'SECONDS', value: timeLeft.seconds },
              ].map((unit, index) => (
                <div
                  key={index}
                  style={{
                    background: 'rgba(7, 9, 19, 0.7)',
                    padding: '10px 8px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    textAlign: 'center',
                  }}
                >
                  <div
                    className="font-bebas"
                    style={{
                      fontSize: 'clamp(24px, 3vw, 36px)',
                      color: '#FFF',
                      lineHeight: 1,
                    }}
                  >
                    {String(unit.value).padStart(2, '0')}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      color: '#94A3B8',
                      fontWeight: '700',
                      letterSpacing: '1px',
                      marginTop: '2px',
                    }}
                  >
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Official Teaser Poster Showcase */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div
            className="glass-card animate-float"
            style={{
              width: '100%',
              maxWidth: '360px',
              aspectRatio: '3/4',
              borderRadius: '20px',
              overflow: 'hidden',
              position: 'relative',
              boxShadow: '0 20px 50px rgba(229, 9, 20, 0.4)',
              border: '2px solid rgba(229, 9, 20, 0.6)',
              cursor: 'pointer',
            }}
            onClick={handleWatchTrailer}
          >
            <img
              src={posters[activePoster].src}
              alt="Spider-Man Brand New Day Poster"
              onError={(e) => (e.target.src = posters[activePoster].fallback)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease',
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(7, 9, 19, 0.9) 0%, transparent 60%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '24px',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: '800',
                  color: '#FFD700',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  marginBottom: '4px',
                }}
              >
                {posters[activePoster].tag}
              </span>
              <h3 className="font-bebas" style={{ fontSize: '24px', color: '#FFF', lineHeight: 1 }}>
                {posters[activePoster].title}
              </h3>
            </div>
          </div>

          {/* Poster Switcher Selector */}
          <div style={{ display: 'flex', gap: '10px' }}>
            {posters.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => {
                  if (soundEnabled) playUIClickSound();
                  setActivePoster(idx);
                }}
                style={{
                  padding: '6px 16px',
                  borderRadius: '20px',
                  background: activePoster === idx ? '#E50914' : 'rgba(255, 255, 255, 0.08)',
                  border: activePoster === idx ? '1px solid #FF1E27' : '1px solid rgba(255, 255, 255, 0.1)',
                  color: activePoster === idx ? '#FFF' : '#94A3B8',
                  fontSize: '11px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                POSTER #{p.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div
        onClick={handleExploreClick}
        className="animate-float"
        style={{
          position: 'absolute',
          bottom: '24px',
          zIndex: 5,
          cursor: 'pointer',
          color: '#94A3B8',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <span style={{ fontSize: '11px', letterSpacing: '2px', fontWeight: '700', textTransform: 'uppercase' }}>SCROLL</span>
        <ChevronDown size={20} color="#E50914" />
      </div>
    </section>
  );
}
