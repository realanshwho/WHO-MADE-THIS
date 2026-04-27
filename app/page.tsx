"use client";

import { useEffect, useState } from 'react';
import { Track, useMusic } from '@/context/MusicContext';
import TrackCard from '@/components/TrackCard';
import { staticTracks } from '@/lib/tracks';

const Splash = ({ onComplete }: { onComplete: () => void }) => {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fadeOutTimer = setTimeout(() => {
      setFadingOut(true);
    }, 5000); // Wait 5 seconds then start fade out

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 5500); // 500ms fade out duration

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <>
      <style>{`
        .splash-logo {
          opacity: 0;
          animation: splashFadeIn 1.5s ease-in forwards;
          width: 250px;
          height: auto;
        }
        @keyframes splashFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <div
        style={{
          position: 'fixed', inset: 0, backgroundColor: '#000', zIndex: 9999,
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          opacity: fadingOut ? 0 : 1,
          transition: 'opacity 0.5s ease-in-out'
        }}
      >
        <img 
          src="/logo.png" 
          alt="WHO MADE THIS Logo"
          className="splash-logo"
        />
      </div>
    </>
  );
};

const BackgroundDetail = () => (
  <>
    <style>{`
      @keyframes float1 {
        0%, 100% { transform: translate(0, 0); opacity: 0.2; }
        50% { transform: translate(40px, -60px); opacity: 0.6; }
      }
      @keyframes float2 {
        0%, 100% { transform: translate(0, 0); opacity: 0.1; }
        50% { transform: translate(-50px, 60px); opacity: 0.4; }
      }
    `}</style>
    <div style={{ position: 'fixed', inset: 0, zIndex: -1, overflow: 'hidden', pointerEvents: 'none', backgroundImage: "url('/logo.png.jpeg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)' }}></div>
      
      <div
        style={{ 
          position: 'absolute', top: '5%', left: '10%', width: '400px', height: '400px', 
          background: 'radial-gradient(circle, rgba(57,255,20,0.15) 0%, transparent 70%)', 
          filter: 'blur(50px)',
          animation: 'float1 8s ease-in-out infinite'
        }}
      />
      <div
        style={{ 
          position: 'absolute', bottom: '15%', right: '10%', width: '500px', height: '500px', 
          background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)', 
          filter: 'blur(60px)',
          animation: 'float2 10s ease-in-out infinite'
        }}
      />
      
      <div style={{ 
        position: 'absolute', inset: 0, 
        backgroundImage: 'linear-gradient(rgba(57,255,20,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(57,255,20,0.03) 1px, transparent 1px)',
        backgroundSize: '50px 50px',
        opacity: 0.6
      }}></div>
    </div>
  </>
);

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const { setQueue } = useMusic();
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    // Load static tracks instead of fetching from API
    console.log('Loaded Static Tracks:', staticTracks);
    setTracks(staticTracks);
    setQueue(staticTracks);
  }, [setQueue]);

  return (
    <>
      {showSplash && <Splash onComplete={() => setShowSplash(false)} />}

      {!showSplash && (
        <main style={{ 
          padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', 
          position: 'relative', minHeight: '100vh',
          opacity: 0, animation: 'fadeIn 0.8s ease-out forwards'
        }}>
          <style>{`
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(20px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
          
          <BackgroundDetail />
          
          {tracks.length === 0 ? (
            <div style={{ textAlign: 'center', opacity: 0.5, marginTop: '20vh' }}>
              <p style={{ fontSize: '1.2rem', letterSpacing: '1px' }}>No tracks available. Upload some via /admin</p>
            </div>
          ) : (
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: '40px',
                paddingTop: '20px'
              }}
            >
              {tracks.map(track => (
                <TrackCard key={track.id} track={track} />
              ))}
            </div>
          )}
        </main>
      )}
    </>
  );
}
