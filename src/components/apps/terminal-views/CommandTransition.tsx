import React, { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

interface CommandTransitionProps {
  commandText: string;
  onComplete: () => void;
}

const CommandTransition: React.FC<CommandTransitionProps> = ({ commandText, onComplete }) => {
  const [showLogs, setShowLogs] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const LOADING_LOGS = [
    "[+] Establishing secure connection...",
    "[+] Bypassing firewall protocols...",
    "[+] Decrypting interface assets... [██████████] 100%",
    "[!] ACCESS GRANTED.",
  ];

  useEffect(() => {
    // After typing animation completes (approximately 1 second)
    const typingDuration = commandText.length * 50 + 500;
    
    const timer = setTimeout(() => {
      setShowLogs(true);
      
      // Display logs rapidly one by one
      LOADING_LOGS.forEach((log, index) => {
        setTimeout(() => {
          setLogs(prev => [...prev, log]);
          
          // After last log, trigger onComplete
          if (index === LOADING_LOGS.length - 1) {
            setTimeout(() => {
              onComplete();
            }, 500);
          }
        }, index * 400);
      });
    }, typingDuration);

    return () => clearTimeout(timer);
  }, [commandText, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-black text-green-400 font-mono p-6 h-full flex flex-col justify-center"
    >
      <div className="space-y-2">
        {/* Command Input with TypeAnimation */}
        <div className="flex items-center gap-2">
          <span className="text-cyan-400">root@cyberops:~$</span>
          <TypeAnimation
            sequence={[commandText]}
            wrapper="span"
            speed={75}
            className="text-green-400 font-bold"
            cursor={false}
          />
        </div>

        {/* Loading Logs */}
        {showLogs && (
          <div className="mt-4 space-y-1">
            {logs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={`text-sm ${
                  log.includes("ACCESS GRANTED")
                    ? "text-green-400 font-bold text-glow-success"
                    : "text-gray-300"
                }`}
              >
                {log}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default CommandTransition;
