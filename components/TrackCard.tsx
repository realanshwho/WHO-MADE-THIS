"use client";

import { Track, useMusic } from '@/context/MusicContext';

export default function TrackCard({ track }: { track: Track }) {
  const { playTrack, currentTrack, isPlaying } = useMusic();
  const isActive = currentTrack?.id === track.id;

  return (
    <>
      <style>{`
        .track-card {
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .track-card:hover {
          transform: scale(1.05);
        }
        .track-card:active {
          transform: scale(0.95);
        }
      `}</style>
      <div
        onClick={() => playTrack(track)}
        className="glow-green-hover track-card"
        style={{
          backgroundColor: 'var(--color-black)',
          border: isActive ? '1px solid var(--color-radium-green)' : '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
          overflow: 'hidden',
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: isActive ? '0 0 20px rgba(57, 255, 20, 0.4)' : 'none',
          position: 'relative',
        }}
      >
        <div style={{ width: '100%', aspectRatio: '1/1', position: 'relative', overflow: 'hidden' }}>
          <img 
            src={track.coverUrl || '/dragon.png'} 
            alt={track.title}
            onError={(e) => { e.currentTarget.src = '/dragon.png'; }}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: isActive ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: isActive ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
          className="card-overlay"
          onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
          onMouseOut={(e) => e.currentTarget.style.opacity = isActive ? '1' : '0'}
          >
            <div 
              className="fire-button"
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
              }}
            >
              {isActive && isPlaying ? '⏸' : '▶'}
            </div>
          </div>
        </div>
        <div style={{ padding: '15px' }}>
          <h3 
            style={{ 
              fontSize: '1.2rem', 
              whiteSpace: 'nowrap', 
              overflow: 'hidden', 
              textOverflow: 'ellipsis',
              marginBottom: '5px',
              color: 'var(--color-white)'
            }}
          >
            {track.title}
          </h3>
          <p 
            style={{ 
              opacity: 0.8, 
              fontSize: '0.9rem',
              whiteSpace: 'nowrap', 
              overflow: 'hidden', 
              textOverflow: 'ellipsis',
              color: 'var(--color-white)'
            }}
          >
            {track.artist}
          </p>
        </div>
      </div>
    </>
  );
}
