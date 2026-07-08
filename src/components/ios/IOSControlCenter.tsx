import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IOSControlCenterProps {
  show: boolean;
  onClose: () => void;
}

export default function IOSControlCenter({ show, onClose }: IOSControlCenterProps) {
  // State for all toggles
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [airplane, setAirplane] = useState(false);
  const [cellular, setCellular] = useState(true);
  const [airdrop, setAirdrop] = useState(false);
  const [rotationLock, setRotationLock] = useState(false);
  const [silent, setSilent] = useState(false);
  const [focus, setFocus] = useState(false);
  const [flashlight, setFlashlight] = useState(false);
  const [screenRecord, setScreenRecord] = useState(false);
  const [brightness, setBrightness] = useState(70);
  const [volume, setVolume] = useState(50);

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.4)",
              zIndex: 9998,
            }}
          />

          {/* Control Center Panel */}
          <motion.div
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              zIndex: 9999,
              pointerEvents: "auto",
            }}
          >
            <div className="grid grid-cols-4 gap-3 p-6 pt-16 max-w-sm mx-auto">
              
              {/* Music Player - col-start-2 col-span-3 row-span-2 */}
              <div
                className="col-start-2 col-span-3 row-span-2 rounded-2xl p-4 flex flex-col justify-between"
                style={{
                  background: "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-lg bg-gray-300 flex-shrink-0"
                    style={{
                      backgroundImage: "url(/music/thumbnail.png)",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-white font-semibold text-sm truncate">Faded</div>
                    <div className="text-white/70 text-xs truncate">Alan Walker</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-6 mt-2">
                  <span className="i-ph:skip-back-fill text-white text-xl" />
                  <span className="i-ph:pause-fill text-white text-2xl" />
                  <span className="i-ph:skip-forward-fill text-white text-xl" />
                </div>
              </div>

              {/* Connectivity Grid (2x2) - col-start-1 col-span-2 row-start-5 row-span-2 */}
              <div className="col-start-1 col-span-2 row-start-5 row-span-2 grid grid-cols-2 gap-2">
                
                {/* Airplane Mode - Orange when active */}
                <button
                  onClick={() => setAirplane(!airplane)}
                  className="rounded-2xl p-3 flex flex-col items-start justify-between aspect-square"
                  style={{
                    background: airplane ? "#FF9500" : "rgba(200, 200, 200, 0.3)",
                    backdropFilter: "blur(60px)",
                    WebkitBackdropFilter: "blur(60px)",
                  }}
                >
                  <span className={`i-ph:airplane ${airplane ? "text-white" : "text-white/90"} text-2xl`} />
                </button>

                {/* Cellular - Green when active */}
                <button
                  onClick={() => setCellular(!cellular)}
                  className="rounded-2xl p-3 flex flex-col items-start justify-between aspect-square"
                  style={{
                    background: cellular ? "#34C759" : "rgba(200, 200, 200, 0.3)",
                    backdropFilter: "blur(60px)",
                    WebkitBackdropFilter: "blur(60px)",
                  }}
                >
                  <span className={`i-ph:signal-bars ${cellular ? "text-white" : "text-white/90"} text-2xl`} />
                </button>

                {/* WiFi - Blue when active */}
                <button
                  onClick={() => setWifi(!wifi)}
                  className="rounded-2xl p-3 flex flex-col items-start justify-between aspect-square"
                  style={{
                    background: wifi ? "#007AFF" : "rgba(200, 200, 200, 0.3)",
                    backdropFilter: "blur(60px)",
                    WebkitBackdropFilter: "blur(60px)",
                  }}
                >
                  <span className={`i-ph:wifi-high ${wifi ? "text-white" : "text-white/90"} text-2xl`} />
                </button>

                {/* Bluetooth - Blue when active */}
                <button
                  onClick={() => setBluetooth(!bluetooth)}
                  className="rounded-2xl p-3 flex flex-col items-start justify-between aspect-square"
                  style={{
                    background: bluetooth ? "#007AFF" : "rgba(200, 200, 200, 0.3)",
                    backdropFilter: "blur(60px)",
                    WebkitBackdropFilter: "blur(60px)",
                  }}
                >
                  <span className={`i-ph:bluetooth ${bluetooth ? "text-white" : "text-white/90"} text-2xl`} />
                </button>

              </div>

              {/* Rotation Lock - col-start-1 row-start-3 (circle) */}
              <button
                onClick={() => setRotationLock(!rotationLock)}
                className="col-start-1 row-start-3 rounded-full p-4 flex items-center justify-center aspect-square"
                style={{
                  background: rotationLock ? "#FF3B30" : "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className={`i-ph:lock-simple ${rotationLock ? "text-white" : "text-white/90"} text-2xl`} />
              </button>

              {/* Silent/Bell - col-start-2 row-start-3 (circle) */}
              <button
                onClick={() => setSilent(!silent)}
                className="col-start-2 row-start-3 rounded-full p-4 flex items-center justify-center aspect-square"
                style={{
                  background: silent ? "#FF3B30" : "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className={`${silent ? "i-ph:bell-slash" : "i-ph:bell"} ${silent ? "text-white" : "text-white/90"} text-2xl`} />
              </button>

              {/* Focus Mode - col-start-1 col-span-2 row-start-4 (horizontal pill) */}
              <button
                onClick={() => setFocus(!focus)}
                className="col-start-1 col-span-2 row-start-4 rounded-2xl p-4 flex items-center gap-3"
                style={{
                  background: focus ? "#5E5CE6" : "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className={`i-ph:moon ${focus ? "text-white" : "text-white/90"} text-2xl flex-shrink-0`} />
                <span className="text-white text-sm font-medium truncate">Focus</span>
              </button>

              {/* Brightness Slider - col-start-3 row-start-3 row-span-4 (vertical pill) */}
              <div
                className="col-start-3 row-start-3 row-span-4 rounded-full p-3 flex flex-col items-center justify-between"
                style={{
                  background: "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className="i-ph:sun text-yellow-300 text-xl mb-2" />
                <div className="flex-1 w-2 bg-white/20 rounded-full relative my-2">
                  <div
                    className="absolute bottom-0 w-full bg-white rounded-full transition-all"
                    style={{ height: `${brightness}%` }}
                  />
                </div>
                <span className="i-ph:sun-dim text-yellow-300/60 text-lg mt-2" />
              </div>

              {/* Volume Slider - col-start-4 row-start-3 row-span-4 (vertical pill) */}
              <div
                className="col-start-4 row-start-3 row-span-4 rounded-full p-3 flex flex-col items-center justify-between"
                style={{
                  background: "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className="i-ph:speaker-high text-white text-xl mb-2" />
                <div className="flex-1 w-2 bg-white/20 rounded-full relative my-2">
                  <div
                    className="absolute bottom-0 w-full bg-white rounded-full transition-all"
                    style={{ height: `${volume}%` }}
                  />
                </div>
                <span className="i-ph:speaker-low text-white/60 text-lg mt-2" />
              </div>

              {/* Screen Mirroring - col-start-3 row-start-7 (circle) */}
              <button
                className="col-start-3 row-start-7 rounded-full p-4 flex items-center justify-center aspect-square"
                style={{
                  background: "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className="i-ph:monitor text-white/90 text-2xl" />
              </button>

              {/* Battery - col-start-4 row-start-7 (circle) */}
              <button
                className="col-start-4 row-start-7 rounded-full p-4 flex items-center justify-center aspect-square"
                style={{
                  background: "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className="i-ph:battery-charging text-green-400 text-2xl" />
              </button>

              {/* Screen Record - col-start-3 row-start-8 (circle, turns red) */}
              <button
                onClick={() => setScreenRecord(!screenRecord)}
                className="col-start-3 row-start-8 rounded-full p-4 flex items-center justify-center aspect-square"
                style={{
                  background: screenRecord ? "#FF3B30" : "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className={`i-ph:record ${screenRecord ? "text-white" : "text-white/90"} text-2xl`} />
              </button>

              {/* Flashlight - col-start-4 row-start-8 (circle, turns blue/white) */}
              <button
                onClick={() => setFlashlight(!flashlight)}
                className="col-start-4 row-start-8 rounded-full p-4 flex items-center justify-center aspect-square"
                style={{
                  background: flashlight ? "#FFFFFF" : "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className={`i-ph:flashlight ${flashlight ? "text-blue-500" : "text-white/90"} text-2xl`} />
              </button>

              {/* Bật máy tính - col-start-1 col-span-2 row-start-9 (horizontal pill) */}
              <button
                className="col-start-1 col-span-2 row-start-9 rounded-2xl p-4 flex items-center gap-3"
                style={{
                  background: "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className="i-ph:laptop text-white/90 text-2xl flex-shrink-0" />
                <span className="text-white text-sm font-medium truncate">Bật máy tính</span>
              </button>

              {/* Tắt máy tính - col-start-3 col-span-2 row-start-9 (horizontal pill) */}
              <button
                className="col-start-3 col-span-2 row-start-9 rounded-2xl p-4 flex items-center gap-3"
                style={{
                  background: "rgba(200, 200, 200, 0.3)",
                  backdropFilter: "blur(60px)",
                  WebkitBackdropFilter: "blur(60px)",
                }}
              >
                <span className="i-ph:laptop text-white/90 text-2xl flex-shrink-0" />
                <span className="text-white text-sm font-medium truncate">Tắt máy tính</span>
              </button>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
