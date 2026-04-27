"use client";

import { staticTracks } from '@/lib/tracks';

export default function AdminPage() {
  return (
    <div className="flex-center" style={{ 
      minHeight: '100vh', 
      padding: '40px 20px',
      backgroundImage: "url('/dragon.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      position: 'relative',
      flexDirection: 'column',
      gap: '40px'
    }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)' }}></div>
      
      <style>{`
        .admin-panel {
          opacity: 0;
          animation: slideUp 0.6s ease-out forwards;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      
      {/* Track List Display Only */}
      <div 
        className="admin-panel"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: '800px',
          padding: '40px',
          border: '1px solid rgba(57,255,20,0.3)',
          borderRadius: '12px',
          backgroundColor: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 0 30px rgba(0,0,0,0.8)',
          marginTop: '40px'
        }}
      >
        <h1 style={{ marginBottom: '10px', textAlign: 'center', fontSize: '2rem', textShadow: '0 0 10px var(--color-radium-green)' }}>
          PORTFOLIO DASHBOARD
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.6)', textAlign: 'center', marginBottom: '30px' }}>
          This app is now a static portfolio. To update these tracks, edit the <code style={{color: 'var(--color-radium-green)'}}>lib/tracks.ts</code> file.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {staticTracks.map(track => (
            <div 
              key={track.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                padding: '15px',
                backgroundColor: 'rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)'}
            >
              <img 
                src={track.coverUrl || '/dragon.png'} 
                alt={track.title} 
                onError={(e) => { e.currentTarget.src = '/dragon.png'; }}
                style={{ width: '60px', height: '60px', borderRadius: '6px', objectFit: 'cover' }} 
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 'bold', color: 'var(--color-white)', fontSize: '1.1rem' }}>{track.title}</div>
                <div style={{ fontSize: '0.9rem', opacity: 0.7, color: 'var(--color-white)', marginBottom: '5px' }}>{track.artist}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.5, color: 'var(--color-white)', fontFamily: 'monospace' }}>
                  Audio: {track.audioUrl} <br/>
                  Cover: {track.coverUrl}
                </div>
              </div>
            </div>
          ))}
          {staticTracks.length === 0 && (
            <div style={{ textAlign: 'center', opacity: 0.5, padding: '20px' }}>No tracks found in lib/tracks.ts</div>
          )}
        </div>
      </div>
    </div>
  );
}
