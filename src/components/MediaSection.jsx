import React, { useState } from 'react';
import { Play, Sparkles, X, Film } from 'lucide-react';
import { playUIClickSound, playWebShooterSound } from '../soundFx';

export default function MediaSection({ soundEnabled, showTrailer, setShowTrailer }) {
  const [activeTrailerId, setActiveTrailerId] = useState('BwntXFBNfOA');

  const trailers = [
    {
      id: 'BwntXFBNfOA',
      title: 'Official Teaser Trailer',
      tag: 'TEASER #1',
      desc: 'First official look at Tom Holland returning as Spider-Man in Phase Six of the MCU.',
    },
    {
      id: 'tLeBDumanoc',
      title: 'Brand New Day Special Teaser',
      tag: 'TEASER #2',
      desc: 'Exclusive extended footage highlighting Peter Parker’s street-level vigilante battle.',
    },
  ];

  const handleOpenTrailer = (videoId) => {
    if (soundEnabled) playWebShooterSound();
    setActiveTrailerId(videoId);
    setShowTrailer(true);
  };

  return (
    <section
      id="media"
      style={{
        padding: '20px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
      }}
    >
      {/* Hero Poster Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/cast/poster2.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.16,
          filter: 'blur(12px) contrast(120%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Hero Ambient Background Radial Gradients */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '550px',
          height: '550px',
          background: 'radial-gradient(circle, rgba(229, 9, 20, 0.25) 0%, rgba(10, 132, 255, 0.12) 50%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#00F2FE',
              fontWeight: '700',
              fontSize: '12px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            <Film size={14} /> Official Video Showcase
          </div>
          <h2
            className="font-bebas"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              lineHeight: 1,
              color: '#FFF',
            }}
          >
            OFFICIAL MOVIE <span className="gradient-text-marvel">TRAILERS</span>
          </h2>
        </div>

        {/* Featured Dual Trailer Showcase */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {trailers.map((t) => (
            <div
              key={t.id}
              className="glass-card"
              style={{
                padding: '30px 24px',
                background: 'linear-gradient(135deg, rgba(7, 9, 19, 0.95), rgba(229, 9, 20, 0.2))',
                border: '1px solid rgba(229, 9, 20, 0.4)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #E50914, #B30710)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 30px rgba(229, 9, 20, 0.8)',
                  cursor: 'pointer',
                  marginBottom: '16px',
                  border: '2px solid #FFF',
                }}
                onClick={() => handleOpenTrailer(t.id)}
              >
                <Play size={28} fill="#FFF" color="#FFF" style={{ marginLeft: '3px' }} />
              </div>

              <span
                style={{
                  fontSize: '10px',
                  fontWeight: '800',
                  color: '#FFD700',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}
              >
                {t.tag}
              </span>

              <h3 className="font-bebas" style={{ fontSize: '26px', color: '#FFF', marginBottom: '6px' }}>
                {t.title}
              </h3>

              <p style={{ color: '#94A3B8', fontSize: '14px', marginBottom: '20px', lineHeight: 1.5 }}>
                {t.desc}
              </p>

              <button onClick={() => handleOpenTrailer(t.id)} className="btn-marvel-primary" style={{ padding: '12px 28px', fontSize: '13px' }}>
                <Play size={16} fill="#FFF" /> PLAY {t.tag}
              </button>
            </div>
          ))}
        </div>

        {/* Trailer Modal Lightbox with Video Switcher */}
        {showTrailer && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 300,
              background: 'rgba(7, 9, 19, 0.95)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
            }}
          >
            {/* Top Video Selector Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '16px',
                zIndex: 10,
              }}
            >
              {trailers.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    if (soundEnabled) playUIClickSound();
                    setActiveTrailerId(t.id);
                  }}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '20px',
                    background: activeTrailerId === t.id ? '#E50914' : 'rgba(255, 255, 255, 0.1)',
                    border: activeTrailerId === t.id ? '1px solid #FF1E27' : '1px solid rgba(255, 255, 255, 0.15)',
                    color: activeTrailerId === t.id ? '#FFF' : '#CBD5E1',
                    fontWeight: '800',
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {t.tag}: {t.title}
                </button>
              ))}
            </div>

            <div
              style={{
                maxWidth: '900px',
                width: '100%',
                aspectRatio: '16/9',
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 0 50px rgba(229, 9, 20, 0.5)',
                border: '2px solid rgba(229, 9, 20, 0.6)',
              }}
            >
              <button
                onClick={() => setShowTrailer(false)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  zIndex: 10,
                  background: 'rgba(7, 9, 19, 0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#FFF',
                  padding: '8px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>

              {/* Embedded Active YouTube Trailer */}
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${activeTrailerId}?autoplay=1&mute=0`}
                title="Spider-Man: Brand New Day Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
