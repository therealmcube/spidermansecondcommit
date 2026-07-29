import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SynopsisSection from './components/SynopsisSection';
import SuitLab from './components/SuitLab';
import CastSection from './components/CastSection';
import WebGame from './components/WebGame';
import MediaSection from './components/MediaSection';
import TicketSection from './components/TicketSection';
import Footer from './components/Footer';
import SpiderSwingAnimation from './components/SpiderSwingAnimation';

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  return (
    <div style={{ minHeight: '100vh', background: '#070913', color: '#F8FAFC', position: 'relative' }}>
      {/* Spider Grid Lines Background Pattern */}
      <div className="spider-grid-bg" />

      {/* Global Navigation Bar */}
      <Navbar soundEnabled={soundEnabled} setSoundEnabled={setSoundEnabled} />

      {/* Main Sections */}
      <main>
        <HeroSection soundEnabled={soundEnabled} onOpenTrailer={() => setShowTrailer(true)} />
        <SynopsisSection soundEnabled={soundEnabled} />
        <SuitLab soundEnabled={soundEnabled} />
        <CastSection soundEnabled={soundEnabled} />
        <WebGame soundEnabled={soundEnabled} />
        <MediaSection soundEnabled={soundEnabled} showTrailer={showTrailer} setShowTrailer={setShowTrailer} />
        <TicketSection soundEnabled={soundEnabled} />
      </main>

      {/* Google-Style Interactive Spider-Man Web Swing Animation Experience */}
      <SpiderSwingAnimation soundEnabled={soundEnabled} />

      {/* Footer */}
      <Footer />
    </div>
  );
}
