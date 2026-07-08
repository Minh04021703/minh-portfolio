import React, { useEffect, useRef } from "react";
import * as AsciinemaPlayer from "asciinema-player";
import "asciinema-player/dist/bundle/asciinema-player.css";

interface AsciinemaReplayProps {
  castUrl: string;
  autoPlay?: boolean;
  loop?: boolean;
  speed?: number;
  idleTimeLimit?: number;
  theme?: "asciinema" | "tango" | "solarized-dark" | "solarized-light" | "monokai";
  poster?: string;
}

const AsciinemaReplay: React.FC<AsciinemaReplayProps> = ({
  castUrl,
  autoPlay = true,
  loop = false,
  speed = 1,
  idleTimeLimit = 2,
  theme = "monokai",
  poster,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Initialize asciinema player
    playerInstanceRef.current = AsciinemaPlayer.create(castUrl, containerRef.current, {
      autoPlay,
      loop,
      speed,
      idleTimeLimit,
      theme,
      poster,
      fit: "width",
      terminalFontSize: "14px",
      terminalLineHeight: 1.5,
    });

    // Cleanup function to dispose player on unmount
    return () => {
      if (playerInstanceRef.current) {
        // AsciinemaPlayer doesn't have a destroy method, but we can clear the container
        if (containerRef.current) {
          containerRef.current.innerHTML = "";
        }
        playerInstanceRef.current = null;
      }
    };
  }, [castUrl, autoPlay, loop, speed, idleTimeLimit, theme, poster]);

  return (
    <div
      ref={containerRef}
      className="asciinema-player-wrapper w-full h-full"
      style={{ minHeight: "400px" }}
    />
  );
};

export default AsciinemaReplay;
