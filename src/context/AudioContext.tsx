import React, { createContext, useContext, ReactNode, useState, useRef, useEffect } from "react";
import music from "~/configs/music";
import type { MusicTrack } from "~/types";

interface AudioContextType {
  currentTrack: MusicTrack | null;
  audioState: {
    playing: boolean;
    currentTime: number;
    duration: number;
  };
  controls: {
    play: () => void;
    pause: () => void;
    toggle: (play?: boolean) => void;
    setTrack: (track: MusicTrack) => void;
    volume: (value: number) => void;
  };
  audioRef: React.RefObject<HTMLAudioElement>;
}

// Create the context with an initial undefined value
const AudioContext = createContext<AudioContextType | undefined>(undefined);

// Create a provider component
export const AudioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<MusicTrack | null>(music[0] || null);
  const [audioState, setAudioState] = useState({
    playing: false,
    currentTime: 0,
    duration: 0,
  });
  const audioRef = useRef<HTMLAudioElement>(null);

  // Update audio src when track changes
  useEffect(() => {
    if (audioRef.current && currentTrack) {
      audioRef.current.src = currentTrack.audio;
      audioRef.current.load();
      if (audioState.playing) {
        audioRef.current.play();
      }
    }
  }, [currentTrack]);

  const controls = {
    play: () => {
      if (audioRef.current) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setAudioState((prev) => ({ ...prev, playing: true }));
            })
            .catch((error) => {
              console.warn("Audio playback prevented or interrupted:", error);
              setAudioState((prev) => ({ ...prev, playing: false }));
            });
        }
      }
    },
    pause: () => {
      if (audioRef.current) {
        audioRef.current.pause();
        setAudioState((prev) => ({ ...prev, playing: false }));
      }
    },
    toggle: (play?: boolean) => {
      const shouldPlay = play !== undefined ? play : !audioState.playing;
      if (shouldPlay) {
        controls.play();
      } else {
        controls.pause();
      }
    },
    setTrack: (track: MusicTrack) => {
      setCurrentTrack(track);
    },
    volume: (value: number) => {
      if (audioRef.current) {
        audioRef.current.volume = value / 100;
      }
    },
  };

  return (
    <AudioContext.Provider value={{ currentTrack, audioState, controls, audioRef }}>
      {children}
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => {
          if (!audioRef.current) return;
          const currentTime = audioRef.current.currentTime || 0;
          const duration = audioRef.current.duration;
          // Guard against NaN duration (before metadata loads)
          const safeDuration = isNaN(duration) ? 0 : duration;
          
          setAudioState((prev) => ({
            ...prev,
            currentTime,
            duration: safeDuration,
          }));
        }}
        onEnded={() => {
          setAudioState((prev) => ({ ...prev, playing: false }));
        }}
        onLoadedMetadata={(e) => {
          // Update duration when metadata is loaded
          if (audioRef.current) {
            const duration = audioRef.current.duration;
            setAudioState((prev) => ({
              ...prev,
              duration: isNaN(duration) ? 0 : duration,
            }));
          }
        }}
      />
    </AudioContext.Provider>
  );
};

// Custom hook to use the audio context
export const useAudioContext = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudioContext must be used within an AudioProvider");
  }
  return context;
};
