import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Heart } from 'lucide-react';
import { HeartbeatEngine } from '../utils/AudioEngine';

export default function MusicController({ isUnlocked }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [heartbeatActive, setHeartbeatActive] = useState(true);
  const [playerReady, setPlayerReady] = useState(false);
  const [showSoundHint, setShowSoundHint] = useState(false);
  
  const playerRef = useRef(null);
  const currentVolumeRef = useRef(25); // Default resting volume (25%)
  const fadeIntervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      setShowSoundHint(false);
    }
  }, [isPlaying]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isPlaying) {
        setShowSoundHint(true);
      }
    }, 2500);

    const handleInteraction = () => {
      setShowSoundHint(false);
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      clearTimeout(timer);
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, [isPlaying]);

  useEffect(() => {
    // 1. Dynamically load YouTube IFrame Player API script
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }

    const enableAutoplayLogic = () => {
      let started = false;

      const tryPlay = () => {
        if (started) return;
        try {
          if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
            playerRef.current.playVideo();
            setIsPlaying(true);
            HeartbeatEngine.start();
            HeartbeatEngine.setVolume(0.2);
            HeartbeatEngine.setBpm(62);
            playerRef.current.setVolume(0);
            fadeMusicVolume(25, 2000);
            
            // Check if player state changes to playing to confirm success
            setTimeout(() => {
              if (playerRef.current && typeof playerRef.current.getPlayerState === 'function') {
                const state = playerRef.current.getPlayerState();
                if (state === 1) { // 1 means playing
                  started = true;
                  cleanup();
                }
              }
            }, 250);
          }
        } catch (e) {
          console.warn("Autoplay attempt failed:", e);
        }
      };

      const handleInteraction = () => {
        tryPlay();
        started = true;
        cleanup();
      };

      const cleanup = () => {
        document.removeEventListener('click', handleInteraction);
        document.removeEventListener('touchstart', handleInteraction);
      };

      // Try immediately
      tryPlay();

      // Setup fallbacks
      document.addEventListener('click', handleInteraction);
      document.addEventListener('touchstart', handleInteraction);
    };

    // 2. Handle YouTube API initialization
    window.onYouTubeIframeAPIReady = () => {
      initPlayer();
    };

    // Fallback if script already initialized in hot reloading
    if (window.YT && window.YT.Player) {
      initPlayer();
    }

    function initPlayer() {
      try {
        playerRef.current = new window.YT.Player('yt-bg-player', {
          height: '1',
          width: '1',
          videoId: 'r3oAMDsC-8Y', // Your target YouTube Video ID
          playerVars: {
            autoplay: 1, // Set to 1 for initial request
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            playlist: 'r3oAMDsC-8Y', // Required for looping in YouTube Player
            rel: 0,
            showinfo: 0,
            modestbranding: 1
          },
          events: {
            onReady: (event) => {
              setPlayerReady(true);
              event.target.setVolume(currentVolumeRef.current);
              enableAutoplayLogic();
            },
            onStateChange: (event) => {
              // Loop backup: force reload if the track ends
              if (event.data === window.YT.PlayerState.ENDED) {
                event.target.playVideo();
              }
            }
          }
        });
      } catch (e) {
        console.warn("YouTube API init failed:", e);
      }
    }

    // 3. Expose global controls for interactive activations
    window.startRomanticVibe = () => {
      if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
        // Start playing
        playerRef.current.playVideo();
        setIsPlaying(true);
        
        // Start synthesized heartbeat
        HeartbeatEngine.start();
        HeartbeatEngine.setVolume(0.2);
        HeartbeatEngine.setBpm(62);

        // Smoothly fade music volume in from 0 to resting 25%
        if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
          playerRef.current.setVolume(0);
        }
        fadeMusicVolume(25, 2000);
      }
    };

    window.enableAutoplay = enableAutoplayLogic;

    window.setMusicVolume = (targetVol, duration = 1200) => {
      fadeMusicVolume(targetVol, duration);
    };

    window.updateHeartbeat = (bpm, volume) => {
      HeartbeatEngine.setBpm(bpm);
      HeartbeatEngine.setVolume(volume);
    };

    return () => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      window.startRomanticVibe = null;
      window.enableAutoplay = null;
      window.setMusicVolume = null;
      window.updateHeartbeat = null;
    };
  }, []);

  // Smooth Volume Fading Utility (using step intervals to avoid sudden volume changes)
  const fadeMusicVolume = (targetVolume, duration = 1000) => {
    if (!playerRef.current || typeof playerRef.current.setVolume !== 'function') return;
    if (isMuted && targetVolume > 0) {
      // If muted, we update the target restoration volume without playing
      currentVolumeRef.current = targetVolume;
      return;
    }

    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    const startVolume = currentVolumeRef.current;
    const steps = 20;
    const stepTime = duration / steps;
    let currentStep = 0;

    fadeIntervalRef.current = setInterval(() => {
      currentStep++;
      const currentVal = startVolume + ((targetVolume - startVolume) * (currentStep / steps));
      
      try {
        if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
          playerRef.current.setVolume(Math.round(currentVal));
        }
      } catch (e) {
        console.warn("SetVolume error:", e);
      }
      
      currentVolumeRef.current = currentVal;

      if (currentStep >= steps) {
        clearInterval(fadeIntervalRef.current);
      }
    }, stepTime);
  };

  const handleTogglePlay = () => {
    if (!playerReady || !playerRef.current) return;

    if (isPlaying) {
      playerRef.current.pauseVideo();
      HeartbeatEngine.stop();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
      if (heartbeatActive) {
        HeartbeatEngine.start();
      }
    }
  };

  const handleToggleMute = () => {
    if (!playerReady || !playerRef.current) return;

    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
      // Smooth fade-in
      fadeMusicVolume(currentVolumeRef.current, 1000);
    } else {
      // Smooth fade-out to 0, then mute player
      const prevVolume = currentVolumeRef.current;
      fadeMusicVolume(0, 800);
      setTimeout(() => {
        try {
          if (playerRef.current && typeof playerRef.current.mute === 'function') {
            playerRef.current.mute();
          }
        } catch (e) {}
        currentVolumeRef.current = prevVolume; // Keep previous value for restore
        setIsMuted(true);
      }, 800);
    }
  };

  const toggleHeartbeat = () => {
    if (heartbeatActive) {
      HeartbeatEngine.stop();
      setHeartbeatActive(false);
    } else {
      if (isPlaying) {
        HeartbeatEngine.start();
      }
      setHeartbeatActive(true);
    }
  };

  return (
    <>
      {/* Hidden YouTube mount frame (absolutely positioned offscreen with zero size) */}
      <div className="fixed top-0 left-0 w-1 h-1 pointer-events-none opacity-0 z-0 overflow-hidden">
        <div id="yt-bg-player" />
      </div>

      {/* Floating Premium Music Control Panel (Positioned in Bottom-Right Corner) */}
      <div className="fixed bottom-6 right-6 z-[999] flex flex-col items-end gap-3 pointer-events-none">
        
        {/* Soft glowing text hint */}
        <AnimatePresence>
          {showSoundHint && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="glass-panel px-4.5 py-3 rounded-2xl border border-rose-500/20 shadow-[0_0_20px_rgba(227,11,93,0.25)] flex flex-col items-center gap-1.5 pointer-events-auto mr-1 mb-1 select-none"
              style={{ maxWidth: '240px' }}
            >
              <span className="font-cursive text-xl sm:text-2xl text-rose-200 text-glow-red text-center leading-tight">
                This story feels better with sound... ❤️
              </span>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                className="text-rose-400"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M11 4v12.17l-3.59-3.58L6 14l6 6 6-6-1.41-1.41L13 16.17V4h-2z" />
                </svg>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Luxury Glass Pill container with Soft Crimson Glows */}
        <motion.div
          animate={!isPlaying ? {
            boxShadow: [
              "0 0 15px rgba(227,11,93,0.15), inset 0 0 15px rgba(227,11,93,0.05)",
              "0 0 30px rgba(227,11,93,0.45), inset 0 0 15px rgba(227,11,93,0.15)",
              "0 0 15px rgba(227,11,93,0.15), inset 0 0 15px rgba(227,11,93,0.05)"
            ]
          } : {}}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="glass-panel px-4.5 py-2.5 rounded-full flex items-center gap-4 box-glow-red border-rose-500/20 shadow-[0_0_20px_rgba(227,11,93,0.2)] select-none pointer-events-auto"
        >
          
          {/* Animated visualizer bars */}
          <div className="flex items-end gap-[3px] h-4 w-7 cursor-pointer" onClick={handleTogglePlay} title="Toggle visualizer track">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`w-[3px] bg-rose-500 rounded-full transition-all duration-300 ${
                  isPlaying && !isMuted ? 'animate-pulse' : 'h-1.5'
                }`}
                style={{
                  height: isPlaying && !isMuted ? `${Math.sin(i) * 11 + 13}px` : '4px',
                  animationDelay: `${i * 0.12}s`,
                  animationDuration: '0.5s'
                }}
              />
            ))}
          </div>

          {/* Heartbeat sound toggle */}
          <button
            onClick={toggleHeartbeat}
            className={`transition-all duration-300 hover:scale-110 p-1.5 rounded-full cursor-pointer ${
              heartbeatActive ? 'text-rose-500 drop-shadow-[0_0_5px_#e30b5d]' : 'text-zinc-500 hover:text-zinc-300'
            }`}
            title="Toggle synthesized Heartbeat sound"
          >
            <Heart className={`w-4 h-4 ${isPlaying && heartbeatActive ? 'animate-heartbeat' : ''}`} />
          </button>

          {/* Play / Pause Toggle Button */}
          <button
            onClick={handleTogglePlay}
            className="text-zinc-300 hover:text-rose-500 transition-all duration-300 p-1 rounded-full hover:scale-110 cursor-pointer"
            title={isPlaying ? "Pause music" : "Play music"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-rose-400" />
            ) : (
              <Play className="w-4 h-4 text-zinc-400 fill-zinc-400/10" />
            )}
          </button>

          {/* Mute / Unmute Toggle Button */}
          <button
            onClick={handleToggleMute}
            className="text-zinc-300 hover:text-rose-500 transition-all duration-300 p-1 rounded-full hover:scale-110 cursor-pointer"
            title={isMuted ? "Unmute music" : "Mute music"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-zinc-400" />
            ) : (
              <Volume2 className="w-4 h-4 text-rose-400" />
            )}
          </button>

        </motion.div>
      </div>
    </>
  );
}
