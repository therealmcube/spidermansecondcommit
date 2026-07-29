import React, { useState } from 'react';
import { BookOpen, ShieldAlert, Sparkles, Zap, MapPin } from 'lucide-react';
import { playUIClickSound } from '../soundFx';

export default function SynopsisSection({ soundEnabled }) {
  const [activeTab, setActiveTab] = useState(0);

  const storylineTabs = [
    {
      title: 'A Forgotten Hero',
      subtitle: 'AFTER DOCTOR STRANGE’S SPELL',
      icon: <MapPin size={18} />,
      content:
        'Following Doctor Strange’s memory spell at the conclusion of No Way Home, Peter Parker lives entirely alone in New York City. Operating from a modest apartment, he crafts a classic hand-stitched suit and pledges to protect Manhattan anonymously, with no Avengers tech and no safety net.',
      highlight: 'A true solo street-level hero starting from scratch.',
    },
    {
      title: 'The Unseen Threat',
      subtitle: 'SHADOW OVER MANHATTAN',
      icon: <ShieldAlert size={18} />,
      content:
        'As Peter patrols the streets, a subterranean syndicate led by Mac Gargan (Scorpion) and mysterious corporate forces emerge. Without his former allies or Stark support, Spider-Man must uncover a conspiracy threatening the heart of Queens and Midtown.',
      highlight: 'Lethal foes targeting Spider-Man without knowing Peter Parker’s name.',
    },
    {
      title: 'The Evolution',
      subtitle: 'MUTATION OF THE SPIDER',
      icon: <Zap size={18} />,
      content:
        'The physical toll of non-stop vigilante battles triggers a physiological shift. Peter’s spider senses heighten, his eyes temporarily turn pitch-black during extreme battles, and his biological capabilities undergo a dark, unpredictable evolution.',
      highlight: 'A dangerous transformation that tests Peter’s humanity.',
    },
  ];

  const handleTabClick = (index) => {
    if (soundEnabled) playUIClickSound();
    setActiveTab(index);
  };

  return (
    <section
      id="synopsis"
      style={{
        padding: '20px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
      }}
    >
      {/* Background Poster Overlay (Hero UI style) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/cast/poster2.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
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
              color: '#E50914',
              fontWeight: '700',
              fontSize: '12px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            <BookOpen size={14} /> Official Classified Story Dossier
          </div>
          <h2
            className="font-bebas"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              lineHeight: 1,
              color: '#FFF',
            }}
          >
            THE STORY OF <span className="gradient-text-marvel">BRAND NEW DAY</span>
          </h2>
        </div>

        {/* Interactive Dossier Layout */}
        <div
          className="glass-card"
          style={{
            padding: '30px',
            background: 'linear-gradient(135deg, rgba(7, 9, 19, 0.95), rgba(15, 23, 42, 0.9))',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Navigation Tabs */}
          <div
            style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '24px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              paddingBottom: '14px',
              flexWrap: 'wrap',
            }}
          >
            {storylineTabs.map((tab, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleTabClick(idx)}
                  style={{
                    background: isActive ? '#E50914' : 'rgba(255, 255, 255, 0.05)',
                    border: isActive ? '1px solid #FF1E27' : '1px solid rgba(255, 255, 255, 0.1)',
                    color: isActive ? '#FFF' : '#94A3B8',
                    padding: '8px 18px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: '700',
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 0 15px rgba(229, 9, 20, 0.4)' : 'none',
                  }}
                >
                  {tab.icon}
                  {tab.title}
                </button>
              );
            })}
          </div>

          {/* Active Content */}
          <div style={{ textAlign: 'left' }}>
            <span
              style={{
                fontSize: '11px',
                fontWeight: '800',
                color: '#00F2FE',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
              }}
            >
              {storylineTabs[activeTab].subtitle}
            </span>
            <h3
              className="font-outfit"
              style={{
                fontSize: '26px',
                color: '#FFF',
                fontWeight: '800',
                margin: '6px 0 14px',
              }}
            >
              {storylineTabs[activeTab].title}
            </h3>
            <p
              style={{
                fontSize: '15px',
                color: '#CBD5E1',
                lineHeight: 1.6,
                marginBottom: '20px',
              }}
            >
              {storylineTabs[activeTab].content}
            </p>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 16px',
                borderRadius: '10px',
                background: 'rgba(229, 9, 20, 0.12)',
                border: '1px solid rgba(229, 9, 20, 0.3)',
                color: '#FFF',
                fontSize: '13px',
                fontWeight: '600',
              }}
            >
              <Sparkles size={16} color="#FFD700" />
              <span>{storylineTabs[activeTab].highlight}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
