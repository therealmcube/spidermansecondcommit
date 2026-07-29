import React, { useState } from 'react';
import { Shield, Zap, Eye, Cpu, Activity, Sparkles, Check } from 'lucide-react';
import { playSuitPowerSound, playUIClickSound } from '../soundFx';

export default function SuitLab({ soundEnabled }) {
  const [selectedSuit, setSelectedSuit] = useState(0);

  const suits = [
    {
      id: 'bnd-cloth',
      name: 'Brand New Day Classic',
      type: 'Hand-Stitched Silk-Cotton Blend',
      origin: 'Sewn by Peter Parker in NYC apartment',
      description: 'The iconic bright red & blue classic suit created by Peter after No Way Home. Light, highly flexible, with custom engineered mechanical web-shooters.',
      color: '#E50914',
      accent: '#0A84FF',
      stats: { agility: 98, stealth: 65, durability: 72, webTension: 94, evolution: 40 },
      features: ['Mechanical Micro-Web Shooters', 'Flexible High-Density Weave', 'Built-in Expressive Lenses', 'Lightweight Aerial Mobility'],
    },
    {
      id: 'stealth-vigilante',
      name: 'Vigilante Night Stealth',
      type: 'Dark Kevlar & Carbon Threading',
      origin: 'Customized for covert alley operations',
      description: 'Engineered for night patrols in Queens and Harlem. Absorbs street lamp reflections and provides thermal insulation during freezing NYC winters.',
      color: '#475569',
      accent: '#00F2FE',
      stats: { agility: 92, stealth: 96, durability: 85, webTension: 88, evolution: 30 },
      features: ['Light-Absorbing Matte Coating', 'Noise-Dampening Soles', 'Thermal Retention Lining', 'Low-Light Lens Filter'],
    },
    {
      id: 'nano-hybrid',
      name: 'Integrated Nano-Hybrid',
      type: 'Stark Nanotech & Classic Weave',
      origin: 'Saved component fragments from Stark Tech',
      description: 'Fuses remaining nanotech fragments into the chest emblem and wrist web-shooters for enhanced durability and real-time structural repair.',
      color: '#FFD700',
      accent: '#E50914',
      stats: { agility: 88, stealth: 70, durability: 95, webTension: 96, evolution: 60 },
      features: ['Self-Healing Nano Strands', 'HUD Target Tracking', 'Reinforced Chest Emblem Armor', 'Impact Dampeners'],
    },
    {
      id: 'symbiote-evolution',
      name: 'Symbiote Strain Evolution',
      type: 'Biological Bio-Organic Mutation',
      origin: 'Triggered by Peter Parker genetic transformation',
      description: 'A dark, living suit mutation arising from Peter\'s internal biological evolution. Grants incredible raw strength and tendril-web capabilities at the cost of emotional stability.',
      color: '#A855F7',
      accent: '#EC4899',
      stats: { agility: 100, stealth: 88, durability: 92, webTension: 100, evolution: 98 },
      features: ['Organic Web Tendrils', 'Enhanced Physical Power', 'Autonomous Reflex Response', 'Ethereal Camouflage Pulse'],
    },
  ];

  const handleSuitSelect = (index) => {
    setSelectedSuit(index);
    if (soundEnabled) playSuitPowerSound();
  };

  const suit = suits[selectedSuit];

  return (
    <section
      id="suitlab"
      style={{
        padding: '20px 24px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
      }}
    >
      {/* Background Poster Visual Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/suit-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          opacity: 0.22,
          filter: 'blur(10px) contrast(115%)',
          transform: 'scale(1.04)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Dark Ambient Backdrop Blur */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(7, 9, 19, 0.75) 0%, rgba(7, 9, 19, 0.96) 100%)',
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
            <Cpu size={14} /> Spider Tech Laboratory
          </div>
          <h2
            className="font-bebas"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              lineHeight: 1,
              color: '#FFF',
            }}
          >
            SUIT & <span className="gradient-text-marvel">GEAR DOSSIER</span>
          </h2>
        </div>

        {/* Main Suit Interface */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {/* Suit Selector List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {suits.map((s, idx) => {
              const isSelected = selectedSuit === idx;
              return (
                <div
                  key={s.id}
                  onClick={() => handleSuitSelect(idx)}
                  className="glass-card"
                  style={{
                    padding: '18px',
                    cursor: 'pointer',
                    borderColor: isSelected ? s.color : 'rgba(255, 255, 255, 0.08)',
                    background: isSelected ? 'rgba(15, 23, 42, 0.95)' : 'rgba(15, 23, 42, 0.55)',
                    boxShadow: isSelected ? `0 0 25px ${s.color}40` : 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div
                      style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: s.color,
                        boxShadow: `0 0 10px ${s.color}`,
                      }}
                    />
                    <div>
                      <div style={{ fontSize: '16px', fontWeight: '700', color: isSelected ? '#FFF' : '#CBD5E1' }}>
                        {s.name}
                      </div>
                      <div style={{ fontSize: '12px', color: '#94A3B8' }}>{s.type}</div>
                    </div>
                  </div>

                  {isSelected && (
                    <div
                      style={{
                        padding: '4px 10px',
                        borderRadius: '20px',
                        background: s.color,
                        color: '#FFF',
                        fontSize: '11px',
                        fontWeight: '800',
                      }}
                    >
                      ACTIVE
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Suit Inspection Radar & Details */}
          <div
            className="glass-card"
            style={{
              padding: '30px',
              borderTop: `4px solid ${suit.color}`,
              background: 'rgba(15, 23, 42, 0.88)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              {/* Header info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: '800', color: suit.color, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                    {suit.origin}
                  </span>
                  <h3 className="font-outfit" style={{ fontSize: '26px', color: '#FFF', fontWeight: '800', marginTop: '2px' }}>
                    {suit.name}
                  </h3>
                </div>
                <Shield size={26} color={suit.color} />
              </div>

              <p style={{ color: '#CBD5E1', fontSize: '14px', lineHeight: 1.6, marginBottom: '22px' }}>
                {suit.description}
              </p>

              {/* Performance Radar Stats */}
              <div style={{ marginBottom: '22px' }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#FFF', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Activity size={15} color="#00F2FE" /> PERFORMANCE METRICS
                </div>

                {[
                  { label: 'AGILITY & MOBILITY', val: suit.stats.agility },
                  { label: 'STEALTH & CAMOUFLAGE', val: suit.stats.stealth },
                  { label: 'IMPACT DURABILITY', val: suit.stats.durability },
                  { label: 'WEB FLUID TENSION', val: suit.stats.webTension },
                  { label: 'EVOLUTION FACTOR', val: suit.stats.evolution },
                ].map((stat, i) => (
                  <div key={i} style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#94A3B8', fontWeight: '700', marginBottom: '3px' }}>
                      <span>{stat.label}</span>
                      <span style={{ color: suit.color }}>{stat.val}%</span>
                    </div>
                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.08)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div
                        className="stat-bar-fill"
                        style={{
                          width: `${stat.val}%`,
                          background: `linear-gradient(90deg, ${suit.color}, ${suit.accent})`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Suit Ability Features List */}
              <div>
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#FFF', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Sparkles size={15} color="#FFD700" /> INTEGRATED SYSTEMS
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {suit.features.map((feat, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '8px 10px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        fontSize: '11px',
                        color: '#CBD5E1',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <Check size={13} color={suit.color} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
