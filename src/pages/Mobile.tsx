import React, { useState } from "react";
import { apps } from "~/configs";
import { useStore } from "~/stores";
import type { MacActions } from "~/types";
import { AnimatePresence, motion } from "framer-motion";
import StatusBar from "~/components/mobile/StatusBar";
import MobileDock from "~/components/mobile/MobileDock";
import IOSControlCenter from "~/components/ios/IOSControlCenter";
import IOSNotificationCenter from "~/components/ios/IOSNotificationCenter";

export default function Mobile(props: MacActions) {
  const [activeApp, setActiveApp] = useState<string | null>(null);
  const [showControlCenter, setShowControlCenter] = useState(false);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  const { dark, brightness, getWallpaper, volume } = useStore((s) => ({
    dark: s.dark,
    brightness: s.brightness,
    getWallpaper: s.getWallpaper,
    volume: s.volume,
  }));

  const { setVolume, setBrightness } = useStore((s) => ({
    setVolume: s.setVolume,
    setBrightness: s.setBrightness,
  }));

  const activeWallpaper = getWallpaper();

  const openApp = (id: string) => {
    setActiveApp(id);
  };

  const closeApp = () => {
    setActiveApp(null);
  };

  const bgStyle: React.CSSProperties = {
    backgroundImage: `url(${dark ? activeWallpaper.night : activeWallpaper.day})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    filter: `brightness(${(brightness as number) * 0.7 + 50}%)`,
    transition: "filter 0.3s ease",
  };

  const dockApps = ["mail", "terminal", "design", "mockup"];

  return (
    <div className="size-full overflow-hidden relative" style={bgStyle}>
      {/* Touch zones for swipe down gestures */}
      <div
        className="fixed top-0 left-0 w-1/3 h-16 z-[9990]"
        onTouchStart={(e) => {
          const touch = e.touches[0];
          (e.target as any).startY = touch.clientY;
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          const startY = (e.target as any).startY;
          if (startY !== undefined && startY < 50 && touch.clientY - startY > 60) {
            setShowNotificationCenter(true);
            (e.target as any).startY = undefined;
          }
        }}
      />
      {/* Control Center disabled on mobile - right swipe zone removed */}

      <StatusBar
        isAppOpen={activeApp !== null}
        appTitle={activeApp ? (activeApp === 'finder' ? 'Files' : apps.find(a => a.id === activeApp)?.title) : ""}
      />

      {/* iOS Control Center */}
      <IOSControlCenter
        show={showControlCenter}
        onClose={() => setShowControlCenter(false)}
        volume={volume}
        brightness={brightness}
        setVolume={setVolume}
        setBrightness={setBrightness}
      />

      {/* iOS Notification Center */}
      <IOSNotificationCenter
        show={showNotificationCenter}
        onClose={() => setShowNotificationCenter(false)}
        openApp={openApp}
      />

      {/* Home Screen (App Grid + Dock) */}
      <AnimatePresence>
        {!activeApp && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex flex-col pt-14"
          >
              {/* App Grid */}
             <div className="flex-1 px-5 pt-6">
                <div className="grid grid-cols-4 gap-x-3 gap-y-7">
                  {apps
                    .filter((app) => app.desktop && !dockApps.includes(app.id) && !["vscode", "siri", "github", "bear", "youtube", "spotify"].includes(app.id))
                    .map((app) => (
                    <div 
                      key={app.id} 
                      className="flex flex-col items-center gap-1.5 cursor-pointer active:opacity-70 transition-opacity" 
                      onClick={() => openApp(app.id)}
                    >
                       <img 
                         src={`/${app.id === 'finder' ? 'img/icons/folder-generic.png' : app.img}`} 
                         alt={app.id === 'finder' ? 'Files' : app.id === 'system-settings' ? 'Settings' : app.title} 
                         className="w-[60px] h-[60px] object-cover rounded-[14px]" 
                       />
                       <span className="text-white text-[11px] font-medium tracking-wide drop-shadow-md text-center whitespace-nowrap overflow-hidden text-ellipsis w-full px-0.5">
                         {app.id === 'finder' ? 'Files' : app.id === 'system-settings' ? 'Settings' : app.title}
                       </span>
                    </div>
                  ))}
                </div>
             </div>

             {/* Dock */}
             <MobileDock openApp={openApp} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active App Window */}
      <AnimatePresence>
        {activeApp && (
          <motion.div
            key="activeApp"
            initial={{ y: "100%", opacity: 0.5 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.5 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute inset-0 z-40 bg-white/85 dark:bg-[#1c1c1e]/85 backdrop-blur-2xl"
          >
             {/* Render the active app's content inside a mobile container */}
             <div className="w-full h-full pt-12 relative overflow-hidden flex flex-col">
               <div className="flex-1 overflow-y-auto no-scrollbar relative">
                 {(() => {
                    const app = apps.find(a => a.id === activeApp);
                    if (!app) return null;
                    return app.content;
                 })()}
               </div>

               {/* Home Indicator line at the bottom to go back */}
               <div className="absolute bottom-1 left-0 right-0 h-6 flex items-end justify-center pb-2 cursor-pointer z-50 bg-gradient-to-t from-white/80 dark:from-black/80 to-transparent" onClick={closeApp}>
                 <div className="w-1/3 h-1.5 bg-black dark:bg-white rounded-full opacity-80 hover:opacity-100 transition-opacity" />
               </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
