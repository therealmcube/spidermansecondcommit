import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Trash2, Zap } from 'lucide-react';
import { playWebShooterSound, playSuitPowerSound } from '../soundFx';

export default function SpiderSwingAnimation({ soundEnabled }) {
  const [active, setActive] = useState(false);
  const [isSwinging, setIsSwinging] = useState(false);
  const [webStickers, setWebStickers] = useState([]);
  const [swingProgress, setSwingProgress] = useState(0);

  const requestRef = useRef();

  // Trigger Spider-Man Web Swing Animation Sequence
  const triggerSwing = () => {
    if (isSwinging) return;
    setIsSwinging(true);
    if (soundEnabled) playWebShooterSound();

    let start = null;
    const duration = 2400; // 2.4s swing duration

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      setSwingProgress(progress);

      if (progress < 1) {
        requestRef.current = requestAnimationFrame(step);
      } else {
        setIsSwinging(false);
        setSwingProgress(0);
      }
    };

    requestRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    return () => cancelAnimationFrame(requestRef.current);
  }, []);

  // Handle clicking anywhere on screen when Web Shooter mode is active
  const handlePageClick = (e) => {
    if (!active) return;

    // Ignore clicks on control panel
    if (e.target.closest('#spider-control-panel')) return;

    if (soundEnabled) playWebShooterSound();

    const newWeb = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
      size: Math.random() * 40 + 50, // web splatter size
      angle: Math.random() * 360,
    };

    setWebStickers((prev) => [...prev, newWeb]);

    // Also trigger Spider-Man swing across screen!
    triggerSwing();
  };

  useEffect(() => {
    if (active) {
      window.addEventListener('click', handlePageClick);
    } else {
      window.removeEventListener('click', handlePageClick);
    }
    return () => window.removeEventListener('click', handlePageClick);
  }, [active, soundEnabled, isSwinging]);

  const toggleMode = () => {
    const next = !active;
    setActive(next);
    if (next) {
      if (soundEnabled) playSuitPowerSound();
      triggerSwing();
    }
  };

  const clearWebs = (e) => {
    e.stopPropagation();
    if (soundEnabled) playWebShooterSound();
    setWebStickers([]);
  };

  // Calculate Spider-Man position along swing arc curve
  const getSpiderPos = (p) => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Swing from left to right along a quadratic curve
    const startX = -100;
    const endX = width + 100;
    const currentX = startX + (endX - startX) * p;

    // Parabolic arc for pendulum swinging
    const arcHeight = height * 0.45;
    const currentY = height * 0.2 + Math.sin(p * Math.PI) * arcHeight;

    // Rotation angle during swing
    const rotation = -30 + p * 80;

    return { x: currentX, y: currentY, rotation };
  };

  const pos = getSpiderPos(swingProgress);

  return (
    <>
      {/* Floating Action Button (Google Spider-Man Easter Egg trigger) */}
      <div
        id="spider-control-panel"
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '28px',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '12px',
        }}
      >
        {active && (
          <div
            className="glass-card"
            style={{
              padding: '12px 18px',
              borderRadius: '20px',
              background: 'rgba(7, 9, 19, 0.92)',
              border: '1px solid #E50914',
              boxShadow: '0 0 25px rgba(229, 9, 20, 0.5)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: '800', color: '#00F2FE', letterSpacing: '1px' }}>
              WEB SHOOTER MODE ACTIVE (CLICK ANYWHERE)
            </span>
            <button
              onClick={clearWebs}
              title="Clear Web Splatters"
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#FFF',
                padding: '6px 12px',
                borderRadius: '12px',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <Trash2 size={13} color="#FF525B" /> Clear Webs ({webStickers.length})
            </button>
          </div>
        )}

        <button
          onClick={toggleMode}
          className="btn-marvel-primary"
          style={{
            borderRadius: '50px',
            padding: '14px 24px',
            boxShadow: active ? '0 0 35px #E50914' : '0 0 20px rgba(229, 9, 20, 0.4)',
            border: active ? '2px solid #FFF' : '1px solid #FF1E27',
            background: active
              ? 'linear-gradient(135deg, #00F2FE 0%, #0A84FF 100%)'
              : 'linear-gradient(135deg, #E50914 0%, #B30710 100%)',
          }}
        >
          {active ? <X size={20} color="#FFF" /> : <Zap size={20} color="#FFF" />}
          <span style={{ fontSize: '13px', fontWeight: '800', letterSpacing: '1px' }}>
            {active ? 'EXIT SPIDER MODE' : 'SPIDER-MAN SWING'}
          </span>
        </button>
      </div>

      {/* Web Splatters Sticking to the Page */}
      {webStickers.map((web) => (
        <div
          key={web.id}
          style={{
            position: 'fixed',
            left: web.x,
            top: web.y,
            transform: `translate(-50%, -50%) rotate(${web.angle}deg)`,
            width: `${web.size}px`,
            height: `${web.size}px`,
            pointerEvents: 'none',
            zIndex: 990,
            opacity: 0.9,
            filter: 'drop-shadow(0 0 8px rgba(0, 242, 254, 0.8))',
          }}
        >
          {/* Animated Web Splatter Vector SVG */}
          <svg viewBox="0 0 100 100" width="100%" height="100%">
            <path
              d="M50 50 L10 10 M50 50 L90 10 M50 50 L90 90 M50 50 L10 90 M50 50 L50 2 M50 50 L50 98 M50 50 L2 50 M50 50 L98 50"
              stroke="#FFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M30 30 Q50 20 70 30 Q80 50 70 70 Q50 80 30 70 Q20 50 30 30"
              fill="none"
              stroke="rgba(0, 242, 254, 0.8)"
              strokeWidth="2"
            />
            <path
              d="M40 40 Q50 35 60 40 Q65 50 60 60 Q50 65 40 60 Q35 50 40 40"
              fill="rgba(255, 255, 255, 0.4)"
              stroke="#00F2FE"
              strokeWidth="1.5"
            />
            <circle cx="50" cy="50" r="5" fill="#E50914" />
          </svg>
        </div>
      ))}

      {/* Spider-Man Full-Screen Animated Swinging Layer */}
      {isSwinging && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 998,
            overflow: 'hidden',
          }}
        >
          {/* Animated Web Strand attached to top center ceiling */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <line
              x1={window.innerWidth / 2}
              y1={0}
              x2={pos.x}
              y2={pos.y}
              stroke="#00F2FE"
              strokeWidth="3.5"
              strokeDasharray="6 3"
              style={{ filter: 'drop-shadow(0 0 10px #00F2FE)' }}
            />
          </svg>

          {/* Spider-Man Character Silhouette Avatar Swinging across screen */}
          <div
            style={{
              position: 'absolute',
              left: pos.x,
              top: pos.y,
              transform: `translate(-50%, -50%) rotate(${pos.rotation}deg)`,
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #E50914 40%, #070913 100%)',
              border: '3px solid #FFF',
              boxShadow: '0 0 40px #E50914, 0 0 80px #00F2FE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.05s linear',
            }}
          >
            {/* Spider Eye Expressive Lenses */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <div
                style={{
                  width: '24px',
                  height: '34px',
                  background: '#FFF',
                  borderRadius: '0 80% 0 80%',
                  transform: 'rotate(-25deg)',
                  boxShadow: '0 0 12px #FFF',
                  border: '2px solid #000',
                }}
              />
              <div
                style={{
                  width: '24px',
                  height: '34px',
                  background: '#FFF',
                  borderRadius: '80% 0 80% 0',
                  transform: 'rotate(25deg)',
                  boxShadow: '0 0 12px #FFF',
                  border: '2px solid #000',
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
