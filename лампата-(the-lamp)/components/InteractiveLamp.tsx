import React, { useEffect, useRef } from 'react';
import { Lightbulb, LightbulbOff } from 'lucide-react';

interface InteractiveLampProps {
  isOn: boolean;
  onToggle: () => void;
}

// A subtle, warm ambient sound (Fireplace/Warm Room Tone)
const AMBIENT_SOUND_URL = 'https://actions.google.com/sounds/v1/ambiences/warm_fireplace.ogg';
const MAX_VOLUME = 0.08; // Kept very low for subtlety
const FADE_DURATION = 1000; // ms
const FADE_INTERVAL = 50; // ms

const InteractiveLamp: React.FC<InteractiveLampProps> = ({ isOn, onToggle }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Initialize audio object
    const audio = new Audio(AMBIENT_SOUND_URL);
    audio.loop = true;
    audio.volume = 0; // Start silent
    audioRef.current = audio;

    return () => {
      // Cleanup
      audio.pause();
      audio.src = '';
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Clear any ongoing fade animation
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    if (isOn) {
      // --- FADE IN ---
      // Attempt to play (browsers may block autoplay until interaction)
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.log("Audio autoplay blocked (waiting for interaction):", error);
        });
      }

      fadeIntervalRef.current = setInterval(() => {
        if (audio.volume < MAX_VOLUME) {
          // Increment volume smoothly
          const newVolume = Math.min(audio.volume + (MAX_VOLUME / (FADE_DURATION / FADE_INTERVAL)), MAX_VOLUME);
          audio.volume = newVolume;
        } else {
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        }
      }, FADE_INTERVAL);

    } else {
      // --- FADE OUT ---
      fadeIntervalRef.current = setInterval(() => {
        if (audio.volume > 0) {
          // Decrement volume smoothly
          const newVolume = Math.max(audio.volume - (MAX_VOLUME / (FADE_DURATION / FADE_INTERVAL)), 0);
          audio.volume = newVolume;
        } else {
          // Stop completely when volume hits 0
          audio.pause();
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        }
      }, FADE_INTERVAL);
    }
  }, [isOn]);

  return (
    <div className="fixed top-0 right-8 z-50 flex flex-col items-center pointer-events-none">
      {/* Cord */}
      <div className="w-0.5 h-24 bg-stone-700 pointer-events-auto cursor-pointer hover:h-26 transition-all duration-300" onClick={onToggle}></div>
      
      {/* Bulb Wrapper */}
      <div 
        onClick={onToggle}
        className={`
          relative p-2 rounded-full transition-all duration-500 cursor-pointer pointer-events-auto
          ${isOn ? 'bg-lamp-gold/20 shadow-[0_0_60px_20px_rgba(255,183,0,0.3)] animate-flicker' : 'bg-transparent'}
        `}
      >
        {isOn ? (
          <Lightbulb className="w-10 h-10 text-lamp-gold" />
        ) : (
          <LightbulbOff className="w-10 h-10 text-stone-600" />
        )}
      </div>
    </div>
  );
};

export default InteractiveLamp;