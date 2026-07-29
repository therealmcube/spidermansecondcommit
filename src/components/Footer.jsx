import React from 'react';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#04060C',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '50px 24px 30px',
        color: '#94A3B8',
        fontSize: '13px',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          textAlign: 'center',
        }}
      >
        {/* Spider Logo Icon */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: '#E50914',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Shield size={18} color="#FFF" />
          </div>
          <span className="font-bebas" style={{ fontSize: '22px', color: '#FFF', letterSpacing: '1px' }}>
            SPIDER-MAN: BRAND NEW DAY
          </span>
        </div>

        {/* Legal copyrights */}
        <div style={{ maxWidth: '700px', lineHeight: 1.6, color: '#64748B', fontSize: '12px' }}>
          © 2026 MARVEL. © 2026 CPII and Marvel Characters, Inc. All Rights Reserved. Spider-Man and all related character names are trademarks of Marvel Characters, Inc. Destin Daniel Cretton film starring Tom Holland.
        </div>
      </div>
    </footer>
  );
}
