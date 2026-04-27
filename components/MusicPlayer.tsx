"use client";

import { useMusic } from '@/context/MusicContext';
import { Play, Pause, SkipBack, SkipForward, Volume2, Maximize2, Minimize2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function MusicPlayer() {
  const { 
    currentTrack, 
    isPlaying, 
    progress, 
    duration, 
    volume, 
    isFullScreen, 
    togglePlayPause, 
    seek, 
    setVolume, 
    toggleFullScreen,
    nextTrack,
    prevTrack
  } = useMusic();

  const [isClient, setIsClient] = useState(false);
  const [showFull, setShowFull] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isFullScreen) {
      setShowFull(true);
    } else {
      const timer = setTimeout(() => setShowFull(false), 500);
      return () => clearTimeout(timer);
    }
  }, [isFullScreen]);

  if (!isClient || !currentTrack) return null;

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const FullScreenPlayer = () => (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px',
        overflow: 'hidden',
        opacity: isFullScreen ? 1 : 0,
        transform: isFullScreen ? 'translateY(0)' : 'translateY(100px)',
        transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: isFullScreen ? 'auto' : 'none'
      }}
    >
      {/* Blurred Background */}
      <div 
        style={{
          position: 'absolute',
          inset: -50,
          backgroundImage: `url(${currentTrack.coverUrl || '/dragon.png'})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(50px) grayscale(100%) brightness(0.2)',
          zIndex: -1,
        }}
      />
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: -1 }} />

      <button 
        onClick={toggleFullScreen}
        style={{ position: 'absolute', top: '40px', right: '40px', background: 'transparent', border: 'none', color: 'var(--color-white)', cursor: 'pointer' }}
      >
        <Minimize2 size={32} />
      </button>

      <div
        style={{
          width: '100%',
          maxWidth: '500px',
          aspectRatio: '1/1',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5), 0 0 40px rgba(57, 255, 20, 0.2)',
          marginBottom: '40px'
        }}
      >
        <img 
          src={currentTrack.coverUrl || '/dragon.png'} 
          alt={currentTrack.title} 
          onError={(e) => { e.currentTarget.src = '/dragon.png'; }}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>
          {currentTrack.title}
        </h1>
        <h2 style={{ fontSize: '1.5rem', opacity: 0.7 }}>
          {currentTrack.artist}
        </h2>
      </div>

      {/* Full screen controls */}
      <div style={{ width: '100%', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span>{formatTime(progress)}</span>
          <input 
            type="range" 
            min={0} 
            max={duration || 100} 
            value={progress} 
            onChange={(e) => seek(Number(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--color-radium-green)' }}
          />
          <span>{formatTime(duration)}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '40px' }}>
          <button onClick={prevTrack} style={{ background: 'transparent', border: 'none', color: 'var(--color-white)', cursor: 'pointer' }}>
            <SkipBack size={40} />
          </button>
          <button 
            onClick={togglePlayPause}
            style={{ 
              width: '80px', height: '80px', borderRadius: '50%', 
              backgroundColor: 'var(--color-radium-green)', color: 'var(--color-black)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: 'none', cursor: 'pointer',
              boxShadow: '0 0 20px rgba(57, 255, 20, 0.5)'
            }}
          >
            {isPlaying ? <Pause size={40} /> : <Play size={40} style={{ marginLeft: '5px' }} />}
          </button>
          <button onClick={nextTrack} style={{ background: 'transparent', border: 'none', color: 'var(--color-white)', cursor: 'pointer' }}>
            <SkipForward size={40} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {showFull && <FullScreenPlayer />}

      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '90px',
        backgroundColor: 'rgba(0,0,0,0.9)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        zIndex: 100,
        boxShadow: '0 -5px 20px rgba(0,0,0,0.5)'
      }}>
        {/* Left: Thumbnail & Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', width: '30%', cursor: 'pointer' }} onClick={toggleFullScreen}>
          <img 
            src={currentTrack.coverUrl || '/dragon.png'} 
            alt={currentTrack.title}
            onError={(e) => { e.currentTarget.src = '/dragon.png'; }}
            style={{ width: '60px', height: '60px', borderRadius: '6px', objectFit: 'cover' }}
          />
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentTrack.title}
            </div>
            <div style={{ fontSize: '0.85rem', opacity: 0.7, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentTrack.artist}
            </div>
          </div>
        </div>

        {/* Center: Controls */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
            <button onClick={prevTrack} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}>
              <SkipBack size={20} />
            </button>
            <button 
              onClick={togglePlayPause}
              style={{ 
                width: '40px', height: '40px', borderRadius: '50%', 
                backgroundColor: 'var(--color-white)', color: 'var(--color-black)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: 'none', cursor: 'pointer',
              }}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} style={{ marginLeft: '2px' }} />}
            </button>
            <button onClick={nextTrack} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer' }}>
              <SkipForward size={20} />
            </button>
          </div>
          
          <div style={{ width: '100%', maxWidth: '400px', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.75rem', opacity: 0.7 }}>
            <span>{formatTime(progress)}</span>
            <input 
              type="range" 
              min={0} 
              max={duration || 100} 
              value={progress} 
              onChange={(e) => seek(Number(e.target.value))}
              style={{ flex: 1, accentColor: 'var(--color-radium-green)', height: '4px' }}
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Right: Volume & Expand */}
        <div style={{ width: '30%', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '15px' }}>
          <Volume2 size={20} style={{ opacity: 0.7 }} />
          <input 
            type="range" 
            min={0} 
            max={1} 
            step={0.01}
            value={volume} 
            onChange={(e) => setVolume(Number(e.target.value))}
            style={{ width: '80px', accentColor: 'var(--color-radium-green)' }}
          />
          <button onClick={toggleFullScreen} style={{ background: 'transparent', border: 'none', color: 'var(--color-white)', cursor: 'pointer', marginLeft: '10px' }}>
            <Maximize2 size={20} />
          </button>
        </div>
      </div>
    </>
  );
}
