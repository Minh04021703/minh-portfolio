import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IOSNotificationCenterProps {
  show: boolean;
  onClose: () => void;
  openApp?: (id: string) => void;
}

export default function IOSNotificationCenter({ show, onClose, openApp }: IOSNotificationCenterProps) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const dayOfWeek = time.toLocaleDateString('en-US', { weekday: 'long' });
  const monthDay = time.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

  const notifications = [
    {
      id: 1,
      app: "Mail",
      icon: "img/icons/mail.png",
      title: "Welcome to Portfolio",
      message: "Check out my latest projects and connect with me!",
      time: "now",
    },
  ];

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Full-screen Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9998] bg-black/40 backdrop-blur-2xl"
            onClick={onClose}
          />

          {/* Notification Center Panel */}
          <motion.div
            initial={{ y: "-100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed top-0 left-0 right-0 z-[9999] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-12 pb-8">
              {/* HUGE Clock - iOS 26 Style */}
              <div className="text-center mb-10 mt-8">
                <div className="text-[5rem] font-bold tracking-tight text-white/90 mb-2 leading-none">
                  {hours}:{minutes}
                </div>
                <div className="text-xl font-medium text-white/70">
                  {dayOfWeek}, {monthDay}
                </div>
              </div>

              {/* Notifications Section */}
              <div className="space-y-3">
                <div className="text-white/50 text-xs font-semibold uppercase tracking-wide px-2 mb-4">
                  Notifications
                </div>

                {notifications.map((notif) => (
                  <motion.div
                    key={notif.id}
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.15, type: "spring", damping: 20 }}
                    className="rounded-3xl bg-gray-800/60 backdrop-blur-xl p-4 cursor-pointer active:scale-95 transition-transform"
                    onClick={() => {
                      if (openApp) {
                        openApp("mail");
                        onClose();
                      }
                    }}
                  >
                    <div className="flex items-start gap-3">
                      {/* Highly Visible App Icon */}
                      <div className="flex-shrink-0">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                            <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                          </svg>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <div className="text-white/95 text-sm font-semibold">
                            {notif.app}
                          </div>
                          <div className="text-white/50 text-xs uppercase tracking-wide">
                            {notif.time}
                          </div>
                        </div>
                        <div className="text-white text-base font-semibold mb-1">
                          {notif.title}
                        </div>
                        <div className="text-white/75 text-sm leading-snug">
                          {notif.message}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* No Earlier Notifications */}
                {notifications.length === 1 && (
                  <div className="text-center py-12">
                    <div className="text-white/40 text-base font-medium">
                      No Earlier Notifications
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Safe Area */}
              <div className="h-10" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
