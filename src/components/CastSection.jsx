import tomHolland from "../assets/cast/Tom Holland.jpg";
import zendaya from "../assets/cast/Zendaya.jpg";
import jacobBatalon from "../assets/cast/Jacob Batalon.jpg";
import jonBernthal from "../assets/cast/Jon Bernthal.jpg";
import michaelMando from "../assets/cast/Michael Mando.jpg";
import markRuffalo from "../assets/cast/Mark Ruffalo.jpg";
import sadieSink from "../assets/cast/Sadie Sink.jpg";
import tramellTillman from "../assets/cast/Tramell Tillman.jpg";
import destinCretton from "../assets/crew/DestinDanielCretton.jpg";
import michaelGiacchino from "../assets/crew/MichaelGiacchino.jpg";
import feigePascal from "../assets/crew/KevinFeigeAmyPascal.jpg";
import chriserik from "../assets/crew/ErikSommersChrisMckenna.webp";
import React, { useState } from 'react';
import { Users, Shield, ExternalLink, Award, Film, X, Sparkles } from 'lucide-react';
import { playUIClickSound } from '../soundFx';

export default function CastSection({ soundEnabled }) {
  const [selectedPerson, setSelectedPerson] = useState(null);

  const castMembers = [
    {
      id: 'tom-holland',
      name: 'Tom Holland',
      image: tomHolland,
      role: 'Peter Parker / Spider-Man',
      category: 'Lead Cast',
      status: 'Active Hero',
      avatarColor: '#E50914',
      bio: 'Peter Parker dedicates his entire existence to anonymously protecting New York City from street-level crime. The extreme isolation and pressure trigger a dangerous genetic evolution in his superpowers—granting organic wrist-webs, pitch-black eyes, and aggressive heightened agility.',
      details: 'Holland leads the new trilogy as a solo street-level hero transitioning into adult responsibility while coping with a world that forgot his existence.',
    },
    {
      id: 'zendaya',
      name: 'Zendaya',
      image: zendaya,
      role: 'Michelle "MJ" Jones-Watson',
      category: 'Lead Cast',
      status: 'Unaware of Peter',
      avatarColor: '#00F2FE',
      bio: 'Attending MIT in Boston alongside Ned Leeds, MJ has no memory of her past romance with Peter Parker due to Doctor Strange’s spell. Her new college relationship causes conflicting emotional grief for Peter as he observes her moving forward while protecting her from afar.',
      details: 'Remains the core emotional anchor of Peter Parker’s journey as he struggles between revealing himself and protecting her safety.',
    },
    {
      id: 'jacob-batalon',
      name: 'Jacob Batalon',
      image: jacobBatalon,
      role: 'Ned Leeds',
      category: 'Supporting Cast',
      status: 'MIT Student',
      avatarColor: '#FFD700',
      bio: 'Pursuing his studies at MIT with MJ, Ned creates a custom "Spidey Tracker" app aiming to discover Spider-Man’s identity and thank him for saving his class. Despite living a successful life, Ned feels an inexplicable "missing link" in his memory.',
      details: 'Ned’s tracker app accidentally uncovers clues regarding the unseen threat looming over Manhattan.',
    },
    {
      id: 'jon-bernthal',
      name: 'Jon Bernthal',
      image: jonBernthal,
      role: 'Frank Castle / The Punisher',
      category: 'Special Guest Star',
      status: 'Lethal Vigilante',
      avatarColor: '#475569',
      bio: 'Operating out of his converted houseboat "Golden Girl" and driving his iconic Battle Van, Frank Castle wages lethal war on Manhattan underworld crime. Recognizing Peter’s shared burden of loss, Castle steps in as a tough mentor helping Peter navigate his dark mutation.',
      details: 'Brings an intense brotherly dynamic and street-level tactical experience to Spider-Man’s solo era.',
    },
    {
      id: 'michael-mando',
      name: 'Michael Mando',
      image: michaelMando,
      role: 'Mac Gargan / Scorpion',
      category: 'Antagonist',
      status: 'Seeking Revenge',
      avatarColor: '#EAB308',
      bio: 'Returns after his incarceration in Homecoming, equipped with deadly cybernetic Scorpion armor and tail weaponry. Fueled by a bitter vendetta against Spider-Man, Gargan strikes at the city’s vulnerable underbelly.',
      details: 'Serves as a ruthless physical threat testing Peter’s evolving superpowers.',
    },
    {
      id: 'mark-ruffalo',
      name: 'Mark Ruffalo',
      image: markRuffalo,
      role: 'Bruce Banner / Hulk',
      category: 'Special Guest Star',
      status: 'Avenger Ally',
      avatarColor: '#22C55E',
      bio: 'Provides vital scientific consultation and superhero guidance as Peter Parker grapples with his internal genetic mutation. Banner utilizes his expertise in gamma radiation and cellular biology to analyze the black-eye mutation taking over Peter’s DNA.',
      details: 'Acts as a compassionate Avenger mentor attempting to prevent Peter’s powers from becoming destructive.',
    },
    {
      id: 'sadie-sink',
      name: 'Sadie Sink',
      image: sadieSink,
      role: 'Undisclosed Mystery Role',
      category: 'New Cast Addition',
      status: 'Classified File',
      avatarColor: '#EC4899',
      bio: 'Joins the MCU in a heavily guarded secret role central to Peter Parker’s new collegiate universe. Speculated to play a key figure tied to the mysterious biological phenomena occurring in New York.',
      details: 'Maintains top-secret Marvel Studios classification regarding her character’s comic book origins.',
    },
    {
      id: 'tramell-tillman',
      name: 'Tramell Tillman',
      image: tramellTillman,
      role: 'Bill Metzger / Corporate Exec',
      category: 'New Cast Addition',
      status: 'Corporate / Ops',
      avatarColor: '#A855F7',
      bio: 'Plays an influential corporate authority figure operating within Manhattan’s high-tech industrial sector. His corporate interests and secretive operations directly conflict with Spider-Man’s vigilante patrols.',
      details: 'Introduces a sophisticated political and financial adversary to the street-level narrative.',
    },
  ];

  const crewMembers = [
    {
      name: 'Destin Daniel Cretton',
      role: 'Director',
      work: 'Shang-Chi and the Legend of the Ten Rings',
      image: destinCretton,
    },
    {
      name: 'Michael Giacchino',
      role: 'Music Composer',
      work: 'Spider-Man Trilogy, The Batman, Up',
      image: michaelGiacchino,
    },
    {
      name: 'Chris McKenna & Erik Sommers',
      role: 'Screenplay Writers',
      work: 'Spider-Man: No Way Home, Far From Home',
      image: chriserik, 
    },
    {
      name: 'Kevin Feige & Amy Pascal',
      role: 'Producers',
      work: 'Marvel Studios & Sony Pictures',
      image: feigePascal,
    },
  ];

  const handleOpenPerson = (person) => {
    if (soundEnabled) playUIClickSound();
    setSelectedPerson(person);
  };

  const handleClosePerson = () => {
    if (soundEnabled) playUIClickSound();
    setSelectedPerson(null);
  };

  return (
    <section
      id="cast"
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
          backgroundImage: 'url(/cast/poster1.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.18,
          filter: 'blur(12px) contrast(120%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Dark Ambient Backdrop Gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(7, 9, 19, 0.75) 0%, rgba(7, 9, 19, 0.95) 100%)',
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
              color: '#FFD700',
              fontWeight: '700',
              fontSize: '12px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '6px',
            }}
          >
            <Users size={14} /> Official Wikipedia Character & Crew Roster
          </div>
          <h2
  className="font-bebas"
  style={{
    fontSize: 'clamp(32px, 5vw, 56px)',
    lineHeight: 1,
    color: '#FFF',
  }}
>
  MAIN CHARACTERS & <span className="gradient-text-marvel">CREW</span>
</h2>
        </div>

        {/* Cast Grid (Text Only Content) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '20px',
            marginBottom: '24px',
          }}
        >
          {castMembers.map((member) => (
            <div
              key={member.id}
              onClick={() => handleOpenPerson(member)}
              className="glass-card"
              style={{
                padding: '20px',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
                borderTop: `4px solid ${member.avatarColor}`,
                background: 'rgba(15, 23, 42, 0.88)',
                backdropFilter: 'blur(16px)',
              }}
            >
              <img 
  src={member.image} 
  alt={member.name} 
  style={{ 
    width: '256px', 
    height: (member.id === 'michael-mando' || member.id === 'tramell-tillman') ? '256px' : '256px',
    objectFit: 'cover',
    borderRadius: '8px',
    alignSelf: 'center'
  }}
/>

              <div>
                {/* Status Badge */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '10px',
                      fontWeight: '800',
                      color: member.avatarColor,
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      padding: '3px 10px',
                      borderRadius: '12px',
                      background: `${member.avatarColor}18`,
                      border: `1px solid ${member.avatarColor}40`,
                    }}
                  >
                    {member.category}
                  </span>
                  <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '700' }}>{member.status}</span>
                </div>

                <h3 className="font-outfit" style={{ fontSize: '20px', fontWeight: '800', color: '#FFF' }}>
                  {member.name}
                </h3>
                <div style={{ fontSize: '13px', color: '#00F2FE', fontWeight: '700', marginBottom: '10px' }}>
                  {member.role}
                </div>

                <p
                  style={{
                    fontSize: '13px',
                    color: '#CBD5E1',
                    lineHeight: 1.6,
                    marginBottom: '10px',
                  }}
                >
                  {member.bio}
                </p>
              </div>

              <div
                style={{
                  marginTop: '10px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: member.avatarColor,
                  fontSize: '11px',
                  fontWeight: '700',
                }}
              >
                <span>INSPECT CHARACTER PURPOSE</span>
                <ExternalLink size={13} />
              </div>
            </div>
          ))}
        </div>

        {/* Visionary Leadership & Filmmakers */}
        <div
          className="glass-card"
          style={{
            padding: '24px',
            background: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(229, 9, 20, 0.3)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#E50914',
              fontWeight: '800',
              fontSize: '13px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            <Film size={18} /> Visionary Leadership & Filmmakers
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '16px',
            }}
          >
            {crewMembers.map((crew, idx) => (
              <div
                key={idx}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {/* Crew Member Image (Only renders if an image is provided) */}
                {crew.image && (
                  <img 
                    src={crew.image} 
                    alt={crew.name} 
                    style={{
                      width: '100%',
                      height: '180px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      marginBottom: '12px'
                    }}
                  />
                )}

                <div
                  style={{
                    fontSize: '10px',
                    color: '#00F2FE',
                    fontWeight: '800',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                  }}
                >
                  {crew.role}
                </div>
                <div style={{ fontSize: '16px', fontWeight: '800', color: '#FFF', marginTop: '3px' }}>
                  {crew.name}
                </div>
                <div style={{ fontSize: '12px', color: '#94A3B8', marginTop: '3px' }}>{crew.work}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Person Dossier Lightbox Modal (Text Only Content) */}
      {selectedPerson && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 300,
            background: 'rgba(7, 9, 19, 0.85)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
          onClick={handleClosePerson}
        >
          <div
            className="glass-card"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '560px',
              width: '100%',
              padding: '32px',
              position: 'relative',
              borderLeft: `6px solid ${selectedPerson.avatarColor}`,
              background: 'rgba(15, 23, 42, 0.96)',
            }}
          >
            <button
              onClick={handleClosePerson}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(255,255,255,0.1)',
                border: 'none',
                color: '#FFF',
                padding: '8px',
                borderRadius: '50%',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>

            <div>
              <div
                style={{
                  fontSize: '11px',
                  fontWeight: '800',
                  color: selectedPerson.avatarColor,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}
              >
                CHARACTER PURPOSE DOSSIER
              </div>

              <h3 className="font-outfit" style={{ fontSize: '28px', color: '#FFF', fontWeight: '800' }}>
                {selectedPerson.name}
              </h3>

              <div style={{ fontSize: '15px', color: '#00F2FE', fontWeight: '700', marginBottom: '16px' }}>
                {selectedPerson.role}
              </div>

              <p style={{ color: '#CBD5E1', fontSize: '15px', lineHeight: 1.65, marginBottom: '20px' }}>
                {selectedPerson.bio}
              </p>

              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: '13px',
                  color: '#94A3B8',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: '#FFF' }}>Wikipedia Insight:</strong> {selectedPerson.details}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
