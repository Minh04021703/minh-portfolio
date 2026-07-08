import { motion, AnimatePresence } from "framer-motion";
import { useAudioContext } from "~/context/AudioContext";
import music from "~/configs/music";
import type { MusicTrack } from "~/types";

export default function MusicApp() {
  const TRACKS = useMemo(() => music, []);
  const { currentTrack, audioState, controls } = useAudioContext();
  const [volume, setVolume] = useState(80);

  const activeTrack = currentTrack || TRACKS[0];

  const playTrack = (track: MusicTrack) => {
    controls.setTrack(track);
    if (!audioState.playing) {
      controls.play();
    }
  };

  const totalSeconds = (dur: string) => {
    const [m, s] = dur.split(":").map(Number);
    return m * 60 + s;
  };

  const progressPercent = audioState.duration > 0 
    ? (audioState.currentTime / audioState.duration) * 100 
    : 0;

  const progressSeconds = Math.floor(audioState.currentTime);
  const remainingSeconds = Math.floor(audioState.duration - audioState.currentTime);
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  useEffect(() => {
    controls.volume(volume);
  }, [volume]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "var(--lg-bg)",
        backdropFilter: "var(--lg-blur-light)",
        WebkitBackdropFilter: "var(--lg-blur-light)",
        borderRadius: "0 0 14px 14px",
        overflow: "hidden",
        color: "var(--c-text)",
      }}
    >
      {/* Mobile: Track List First | Desktop: Player Bar First */}
      <div className="flex flex-col h-full md:flex-col-reverse">
        
        {/* Track List Section - Mobile: at top with flex-1 | Desktop: in main area */}
        <div className="flex-1 overflow-y-auto pb-24 md:pb-0 md:flex md:overflow-hidden">
          {/* Desktop Sidebar */}
          <div
            className="hidden md:flex md:flex-col"
            style={{
              width: "200px",
              flexShrink: 0,
              borderRight: "var(--lg-border)",
              background: "var(--lg-bg-tinted)",
              backdropFilter: "var(--lg-blur-light)",
              WebkitBackdropFilter: "var(--lg-blur-light)",
              padding: "16px 12px",
              gap: "4px"
            }}
          >
            {/* Search */}
            <div style={{ marginBottom: "16px", padding: "0 8px" }}>
              <div style={{ display: "flex", alignItems: "center", background: "var(--c-bg-tertiary)", borderRadius: "6px", padding: "4px 8px", gap: "6px" }}>
                <span className="i-ph:magnifying-glass" style={{ width: "12px", height: "12px", color: "var(--c-text-secondary)" }} />
                <span style={{ fontSize: "12px", color: "var(--c-text-tertiary)" }}>Search</span>
              </div>
            </div>

            {[
              { icon: "i-ph:music-note", label: "Listen Now" },
              { icon: "i-ph:magnifying-glass", label: "Browse" },
              { icon: "i-ph:radio", label: "Radio" }
            ].map((item, i) => (
              <button
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 12px",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--c-text)",
                  fontSize: "13px",
                  fontWeight: 500,
                  textAlign: "left",
                  width: "100%",
                }}
              >
                <span className={item.icon} style={{ width: "16px", height: "16px" }} />
                {item.label}
              </button>
            ))}
          </div>

          {/* Track List Content */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }} className="px-4 py-6 md:px-8 md:py-6">
              <div
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  padding: "0 0 24px 0",
                  color: "var(--c-text)",
                  letterSpacing: "-0.5px"
                }}
                className="text-2xl md:text-3xl"
              >
                Library
              </div>
              {TRACKS.map((track, i) => (
                <motion.div
                  key={track.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => playTrack(track)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "12px 16px",
                    cursor: "pointer",
                    background:
                      activeTrack?.id === track?.id
                        ? "rgba(255,45,85,0.1)"
                        : "transparent",
                    borderRadius: "12px",
                    margin: "4px 0",
                    transition: "background 0.15s ease",
                  }}
                  className="gap-3 p-3 md:gap-4 md:p-4"
                  onMouseEnter={(e) => {
                    if (activeTrack?.id !== track?.id)
                      (e.currentTarget as HTMLElement).style.background =
                        "var(--c-bg-tertiary)";
                  }}
                  onMouseLeave={(e) => {
                    if (activeTrack?.id !== track?.id)
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <img
                    src={track?.cover}
                    alt={track?.album}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 8,
                      objectFit: "cover",
                      flexShrink: 0,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                    }}
                    className="w-12 h-12 md:w-12 md:h-12"
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: activeTrack.id === track.id ? 600 : 500,
                        color:
                          activeTrack?.id === track?.id ? "var(--system-pink, #FF2D55)" : "var(--c-text)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {track.title}
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "var(--c-text-secondary)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {track.artist}
                    </div>
                  </div>
                  <span style={{ fontSize: "12px", color: "var(--c-text-tertiary)", flexShrink: 0 }}>
                    {track.duration}
                  </span>
                  {activeTrack?.id === track?.id && audioState.playing && (
                    <div style={{ display: "flex", gap: "3px", alignItems: "flex-end", flexShrink: 0 }}>
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [4, 12, 6, 10, 4] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                          style={{
                            width: 3,
                            borderRadius: 2,
                            background: "var(--system-pink, #FF2D55)",
                          }}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Player Bar - Mobile: fixed bottom mini-player | Desktop: expanded at top */}
        <div
          className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md shadow-lg z-50 border-t
                     md:relative md:bottom-auto md:left-auto md:w-auto md:bg-transparent md:backdrop-blur-none md:shadow-none md:border-t-0 md:border-b md:z-auto"
          style={{
            padding: "12px 16px 20px 16px",
            borderColor: "rgba(0,0,0,0.1)",
          }}
        >
          {/* Mobile Mini-Player Layout */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Album Art */}
            <div style={{ width: 48, height: 48, borderRadius: 8, overflow: "hidden", flexShrink: 0, background: "var(--c-bg-tertiary)" }}>
              {activeTrack?.cover && (
                <img
                  src={activeTrack.cover}
                  alt={activeTrack.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
            </div>

            {/* Track Info */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--c-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {activeTrack?.title || "No track playing"}
              </div>
              <div style={{ fontSize: "12px", color: "var(--c-text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {activeTrack?.artist || "Unknown"}
              </div>
            </div>

            {/* Play Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
              <button
                onClick={() => controls.toggle()}
                style={{
                  background: "var(--system-pink, #FF2D55)",
                  border: "none",
                  borderRadius: "50%",
                  width: 40,
                  height: 40,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  boxShadow: "0 4px 12px rgba(255,45,85,0.3)"
                }}
              >
                <span className={audioState.playing ? "i-ph:pause-fill" : "i-ph:play-fill"} style={{ width: "20px", height: "20px" }} />
              </button>
            </div>
          </div>

          {/* Desktop: Full Player (LCD Display + Controls) */}
          <div
            className="hidden md:flex md:items-center md:gap-6"
            style={{
              borderBottom: "var(--lg-border)",
              background: "var(--lg-bg-tinted)",
              backdropFilter: "var(--lg-blur-light)",
              WebkitBackdropFilter: "var(--lg-blur-light)",
              padding: "12px 24px",
              height: "72px",
            }}
          >
            {/* Controls */}
            <div style={{ display: "flex", alignItems: "center", gap: "20px", width: "180px" }}>
              <button
                style={{ background: "none", border: "none", color: "var(--c-text-secondary)", cursor: "pointer", padding: 0, display: "flex", alignItems: "center" }}
              >
                <span className="i-ph:skip-back-fill" style={{ width: "24px", height: "24px" }} />
              </button>
              <button
                onClick={() => controls.toggle()}
                style={{
                  background: "var(--system-pink, #FF2D55)",
                  border: "none",
                  borderRadius: "50%",
                  width: 40,
                  height: 40,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  boxShadow: "0 4px 12px rgba(255,45,85,0.3)"
                }}
              >
                <span className={audioState.playing ? "i-ph:pause-fill" : "i-ph:play-fill"} style={{ width: "20px", height: "20px" }} />
              </button>
              <button
                style={{ background: "none", border: "none", color: "var(--c-text-secondary)", cursor: "pointer", padding: 0, display: "flex", alignItems: "center" }}
              >
                <span className="i-ph:skip-forward-fill" style={{ width: "24px", height: "24px" }} />
              </button>
            </div>

            {/* Track info & Progress (LCD Display) */}
            <div style={{ flex: 1, maxWidth: "500px", margin: "0 auto", background: "var(--c-bg-tertiary)", borderRadius: "8px", border: "1px solid var(--c-border)", padding: "6px 12px", display: "flex", flexDirection: "column", gap: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <img src={activeTrack.cover} alt="" style={{ width: 20, height: 20, borderRadius: 4, objectFit: "cover", boxShadow: "0 1px 4px rgba(0,0,0,0.1)" }} />
                <div style={{ fontSize: "12px", fontWeight: 600, color: "var(--c-text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {activeTrack.title} <span style={{ fontWeight: 400, color: "var(--c-text-secondary)" }}>— {activeTrack.artist}</span>
                </div>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "10px", color: "var(--c-text-tertiary)", minWidth: 28 }}>{fmt(progressSeconds)}</span>
                <div
                  style={{ flex: 1, height: 4, background: "var(--c-bg-tertiary)", borderRadius: 2, overflow: "hidden", cursor: "pointer" }}
                >
                  <div style={{ width: `${progressPercent}%`, height: "100%", background: "var(--c-text)", borderRadius: 2, transition: "width 0.3s linear" }} />
                </div>
                <span style={{ fontSize: "10px", color: "var(--c-text-tertiary)", minWidth: 28, textAlign: "right" }}>-{fmt(remainingSeconds)}</span>
              </div>
            </div>

            {/* Volume */}
            <div style={{ width: "180px", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "8px" }}>
              <span className="i-ph:speaker-low" style={{ width: "16px", height: "16px", color: "var(--c-text-secondary)" }} />
              <div 
                style={{ width: "80px", height: 4, background: "var(--c-bg-tertiary)", borderRadius: 2, overflow: "hidden", cursor: "pointer" }}
                onClick={(e) => {
                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                  const newVolume = ((e.clientX - rect.left) / rect.width) * 100;
                  setVolume(newVolume);
                }}
              >
                <div style={{ width: `${volume}%`, height: "100%", background: "var(--c-text-secondary)", borderRadius: 2 }} />
              </div>
              <span className="i-ph:speaker-high" style={{ width: "16px", height: "16px", color: "var(--c-text-secondary)" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
