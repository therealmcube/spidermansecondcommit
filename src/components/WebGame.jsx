import React, { useState, useEffect } from 'react';
import { Crosshair, Trophy, RefreshCw, Zap, Target } from 'lucide-react';
import { playWebShooterSound, playUIClickSound } from '../soundFx';

export default function WebGame({ soundEnabled }) {
  const [gameState, setGameState] = useState('idle'); // idle, playing, gameover
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(25);
  const [targetPos, setTargetPos] = useState({ top: '40%', left: '50%' });
  const [targetType, setTargetType] = useState('drone'); // drone, boss, golden
  const [splats, setSplats] = useState([]);

  useEffect(() => {
    let timer;
    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('gameover');
      if (score > highScore) setHighScore(score);
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, score, highScore]);

  const moveTarget = () => {
    const randomTop = Math.floor(Math.random() * 65 + 15) + '%';
    const randomLeft = Math.floor(Math.random() * 70 + 15) + '%';
    const types = ['drone', 'drone', 'drone', 'boss', 'golden'];
    const selectedType = types[Math.floor(Math.random() * types.length)];

    setTargetPos({ top: randomTop, left: randomLeft });
    setTargetType(selectedType);
  };

  const handleStartGame = () => {
    if (soundEnabled) playWebShooterSound();
    setScore(0);
    setTimeLeft(25);
    setSplats([]);
    setGameState('playing');
    moveTarget();
  };

  const handleTargetClick = (e) => {
    if (gameState !== 'playing') return;
    if (soundEnabled) playWebShooterSound();

    const rect = e.currentTarget.getBoundingClientRect();
    const splatX = e.clientX - rect.left;
    const splatY = e.clientY - rect.top;

    setSplats((prev) => [...prev, { id: Date.now(), x: splatX, y: splatY }]);

    let points = 100;
    if (targetType === 'boss') points = 250;
    if (targetType === 'golden') points = 500;

    setScore((prev) => prev + points);
    moveTarget();
  };

  return (
    <section
      id="webgame"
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
          backgroundImage: 'url(/cast/poster1.jpg)',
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
            <Crosshair size={14} /> Interactive Web Training
          </div>
          <h2
            className="font-bebas"
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              lineHeight: 1,
              color: '#FFF',
            }}
          >
            WEB-SHOOTER <span className="gradient-text-marvel">TARGET PRACTICE</span>
          </h2>
        </div>

        {/* Game Arena Container */}
        <div
          className="glass-card"
          style={{
            height: '420px',
            position: 'relative',
            borderRadius: '20px',
            overflow: 'hidden',
            background: 'rgba(7, 9, 19, 0.92)',
            border: '2px solid rgba(229, 9, 20, 0.4)',
            cursor: gameState === 'playing' ? 'crosshair' : 'default',
          }}
        >
          {/* Game Stats Bar */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              zIndex: 10,
              padding: '14px 24px',
              background: 'rgba(7, 9, 19, 0.85)',
              backdropFilter: 'blur(10px)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '800', letterSpacing: '1px' }}>SCORE</span>
                <div className="font-bebas" style={{ fontSize: '24px', color: '#FFF', lineHeight: 1 }}>
                  {score}
                </div>
              </div>
              <div>
                <span style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '800', letterSpacing: '1px' }}>HIGH SCORE</span>
                <div className="font-bebas" style={{ fontSize: '24px', color: '#FFD700', lineHeight: 1 }}>
                  {highScore}
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '800', letterSpacing: '1px' }}>TIME REMAINING</span>
              <div
                className="font-bebas"
                style={{
                  fontSize: '24px',
                  color: timeLeft <= 5 ? '#E50914' : '#00F2FE',
                  lineHeight: 1,
                }}
              >
                {timeLeft}S
              </div>
            </div>
          </div>

          {/* Web Splat Effects */}
          {splats.map((s) => (
            <div
              key={s.id}
              style={{
                position: 'absolute',
                top: `${s.y}px`,
                left: `${s.x}px`,
                transform: 'translate(-50%, -50%)',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(0,242,254,0.4) 60%, transparent 100%)',
                filter: 'blur(2px)',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            />
          ))}

          {/* Idle / Start Overlay */}
          {gameState === 'idle' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 20,
                background: 'rgba(7, 9, 19, 0.9)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '24px',
              }}
            >
              <Target size={48} color="#E50914" style={{ marginBottom: '14px' }} />
              <h3 className="font-bebas" style={{ fontSize: '32px', color: '#FFF' }}>
                SPIDER-MAN TARGET PRACTICE SIMULATOR
              </h3>
              <p style={{ color: '#94A3B8', maxWidth: '440px', marginBottom: '20px', fontSize: '14px' }}>
                Test your web-shooting reflexes by neutralizing moving threat drones before time runs out.
              </p>
              <button onClick={handleStartGame} className="btn-marvel-primary">
                <Zap size={18} /> START TARGET SESSION
              </button>
            </div>
          )}

          {/* Game Over Overlay */}
          {gameState === 'gameover' && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 20,
                background: 'rgba(7, 9, 19, 0.92)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '24px',
              }}
            >
              <Trophy size={48} color="#FFD700" style={{ marginBottom: '14px' }} />
              <h3 className="font-bebas" style={{ fontSize: '36px', color: '#FFF' }}>
                SESSION COMPLETE
              </h3>
              <div style={{ fontSize: '18px', color: '#00F2FE', fontWeight: '700', marginBottom: '6px' }}>
                FINAL SCORE: {score}
              </div>
              <p style={{ color: '#CBD5E1', marginBottom: '20px', fontSize: '14px' }}>
                {score >= 2000 ? 'Master Web-Slinger Status Achieved!' : 'Good effort, Parker. Keep honing your reflexes!'}
              </p>
              <button onClick={handleStartGame} className="btn-marvel-primary">
                <RefreshCw size={18} /> REPLAY SESSION
              </button>
            </div>
          )}

          {/* Playable Target Drone */}
          {gameState === 'playing' && (
            <div
              onClick={handleTargetClick}
              style={{
                position: 'absolute',
                top: targetPos.top,
                left: targetPos.left,
                transform: 'translate(-50%, -50%)',
                width: targetType === 'boss' ? '65px' : '48px',
                height: targetType === 'boss' ? '65px' : '48px',
                borderRadius: '50%',
                background:
                  targetType === 'golden'
                    ? 'radial-gradient(circle, #FFD700 0%, #B8860B 100%)'
                    : targetType === 'boss'
                    ? 'radial-gradient(circle, #A855F7 0%, #4C1D95 100%)'
                    : 'radial-gradient(circle, #E50914 0%, #7F1D1D 100%)',
                boxShadow:
                  targetType === 'golden'
                    ? '0 0 25px #FFD700'
                    : targetType === 'boss'
                    ? '0 0 25px #A855F7'
                    : '0 0 20px #E50914',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'crosshair',
                transition: 'top 0.3s ease, left 0.3s ease',
                zIndex: 8,
              }}
            >
              <Crosshair size={targetType === 'boss' ? 30 : 22} color="#FFF" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
