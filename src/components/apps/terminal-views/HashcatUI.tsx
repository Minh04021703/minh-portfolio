import React, { useState, useEffect } from "react";

interface HashcatUIProps {
  onBack: () => void;
}

const HashcatUI: React.FC<HashcatUIProps> = ({ onBack }) => {
  const [isCracking, setIsCracking] = useState(false);
  const [progress, setProgress] = useState(0);
  const [crackedPasswords, setCrackedPasswords] = useState<Array<{hash: string, password: string}>>([]);

  const passwordDatabase = [
    { hash: "5f4dcc3b5aa765d61d8327deb882cf99", password: "password" },
    { hash: "e10adc3949ba59abbe56e057f20f883e", password: "123456" },
    { hash: "25d55ad283aa400af464c76d713c07ad", password: "12345678" },
    { hash: "d8578edf8458ce06fbc5bb76a58c5ca4", password: "qwerty" },
    { hash: "098f6bcd4621d373cade4e832627b4f6", password: "test" },
  ];

  useEffect(() => {
    if (isCracking && progress < 100) {
      const timer = setInterval(() => {
        setProgress((prev) => {
          const newProgress = Math.min(prev + 2, 100);
          
          // Reveal passwords progressively
          const passwordIndex = Math.floor((newProgress / 100) * passwordDatabase.length);
          if (passwordIndex > crackedPasswords.length && passwordIndex <= passwordDatabase.length) {
            setCrackedPasswords(passwordDatabase.slice(0, passwordIndex));
          }
          
          return newProgress;
        });
      }, 150);

      return () => clearInterval(timer);
    }
  }, [isCracking, progress]);

  const handleStartAttack = () => {
    setIsCracking(true);
    setProgress(0);
    setCrackedPasswords([]);
  };

  return (
    <div className="h-full w-full bg-[#0d1117] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-green-800">
        <div className="text-green-400 font-mono text-sm font-bold">
          HASHCAT - PASSWORD CRACKING & TOR NETWORK
        </div>
        <button
          onClick={onBack}
          className="bg-green-600 hover:bg-green-700 text-white font-mono text-xs px-4 py-1 rounded border border-green-400 transition-colors"
        >
          ← EXIT
        </button>
      </div>

      {/* Main Terminal Content */}
      <div className="flex-1 overflow-auto p-4 bg-black font-mono text-sm">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Hashcat Session Info */}
          <div className="text-green-400">
            <div className="text-cyan-400 text-lg mb-2">═══════════════════════════════════════════════════════════</div>
            <div className="text-yellow-300 text-xl font-bold mb-2">hashcat (v6.2.6) starting...</div>
            <div className="text-cyan-400 text-lg mb-4">═══════════════════════════════════════════════════════════</div>
          </div>

          {/* System Info */}
          <div className="space-y-1 text-gray-300">
            <div><span className="text-cyan-400">OpenCL API</span> (OpenCL 3.0) - Platform #1 [NVIDIA Corporation]</div>
            <div className="ml-4">Device #1: NVIDIA GeForce RTX 3080, 10240 MB, 68 MCU</div>
            <div className="ml-4">Device #2: NVIDIA GeForce RTX 3080, 10240 MB, 68 MCU</div>
            <div className="text-green-400 mt-2">[INFO] Initialized 2 GPU(s) successfully</div>
          </div>

          {/* Interactive Launch Button */}
          {!isCracking && (
            <div className="flex justify-center my-6">
              <button
                onClick={handleStartAttack}
                className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-mono text-sm md:text-base px-4 py-2 rounded-lg border-2 border-red-400 transition-all transform hover:scale-105 shadow-lg"
              >
                [ INITIALIZE BRUTE-FORCE ATTACK ]
              </button>
            </div>
          )}

          {/* Progress Bar */}
          {isCracking && (
            <div className="bg-gray-900 border border-yellow-600 p-4 rounded-lg">
              <div className="text-yellow-300 font-bold mb-2">◆ ATTACK IN PROGRESS</div>
              <div className="w-full bg-gray-800 rounded-full h-6 overflow-hidden border border-cyan-600">
                <div
                  className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-300 flex items-center justify-center text-black font-bold text-xs"
                  style={{ width: `${progress}%` }}
                >
                  {progress}%
                </div>
              </div>
              <div className="text-gray-300 text-xs mt-2">
                <div>Speed: {(progress * 1234567).toLocaleString()} H/s</div>
                <div>Recovered: {crackedPasswords.length}/5 hashes</div>
              </div>
            </div>
          )}

          {/* Hash Info */}
          <div className="bg-gray-900 border border-cyan-600 p-4 rounded-lg space-y-2">
            <div className="text-yellow-300 font-bold">◆ NTLM Hash Analysis</div>
            <div className="text-gray-300 text-xs space-y-1">
              <div><span className="text-cyan-400">Hash Mode:</span> 1000 (NTLM)</div>
              <div><span className="text-cyan-400">Hash Target:</span> Multiple targets (5 hashes)</div>
              <div><span className="text-cyan-400">Attack Mode:</span> Brute-Force (Mask Attack)</div>
              <div><span className="text-cyan-400">Mask:</span> ?a?a?a?a?a?a?a?a (8 characters, all character sets)</div>
              <div><span className="text-cyan-400">Wordlist:</span> /usr/share/wordlists/rockyou.txt + rules</div>
            </div>
          </div>

          {/* Cracked Passwords */}
          {crackedPasswords.length > 0 && (
            <div className="bg-gray-900 border border-green-600 p-4 rounded-lg">
              <div className="text-green-400 font-bold mb-3">◆ CRACKED PASSWORDS</div>
              <div className="space-y-2">
                {crackedPasswords.map((item, idx) => (
                  <div key={idx} className="bg-black border border-green-700 p-2 rounded text-xs animate-pulse">
                    <div className="text-red-400">Hash: {item.hash}</div>
                    <div className="text-green-400 font-bold">Password: {item.password}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Session Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            <div className="bg-gray-900 border border-purple-600 p-3 rounded-lg">
              <div className="text-purple-400 text-xs mb-1">◆ Session</div>
              <div className="text-gray-300 text-xs space-y-1">
                <div>Status: {isCracking ? <span className="text-yellow-300">Running</span> : <span className="text-green-400">Ready</span>}</div>
                <div>Time Started: {new Date().toLocaleTimeString()}</div>
                <div>GPU Temp: 68°C / 72°C</div>
              </div>
            </div>
            <div className="bg-gray-900 border border-blue-600 p-3 rounded-lg">
              <div className="text-blue-400 text-xs mb-1">◆ Performance</div>
              <div className="text-gray-300 text-xs space-y-1">
                <div>Candidates: {isCracking ? `${(progress * 95847).toLocaleString()}/K` : "0"}</div>
                <div>Rejected: {isCracking ? (progress * 123).toFixed(0) : "0"}</div>
                <div>Restore Point: {isCracking ? "Auto" : "None"}</div>
              </div>
            </div>
          </div>

          {/* Tor Network Info */}
          <div className="bg-gray-900 border border-indigo-600 p-4 rounded-lg space-y-2">
            <div className="text-indigo-400 font-bold">◆ TOR NETWORK ROUTING</div>
            <div className="text-gray-300 text-xs space-y-1">
              <div><span className="text-indigo-400">Connection:</span> <span className="text-green-400">ESTABLISHED</span></div>
              <div><span className="text-indigo-400">Circuit:</span> USA → Germany → Netherlands → Exit</div>
              <div><span className="text-indigo-400">IP Address:</span> 185.220.101.42 (Anonymous)</div>
              <div><span className="text-indigo-400">Encryption:</span> AES-256-GCM (3-layer onion routing)</div>
              <div className="mt-2 text-yellow-300">⚠ All traffic is anonymized through Tor network</div>
            </div>
          </div>

          {/* Terminal Output */}
          <div className="bg-black border border-gray-700 p-4 rounded-lg font-mono text-xs">
            <div className="text-green-400">[*] Hashcat initialized successfully</div>
            <div className="text-cyan-400">[*] Loading NTLM hash database...</div>
            <div className="text-cyan-400">[*] Connecting to Tor network...</div>
            <div className="text-green-400">[+] Tor circuit established: 3 hops</div>
            <div className="text-cyan-400">[*] Activating GPU acceleration...</div>
            <div className="text-green-400">[+] RTX 3080 x2 ready (10GB VRAM each)</div>
            {isCracking && (
              <>
                <div className="text-yellow-300 mt-2">[!] Brute-force attack initiated...</div>
                <div className="text-yellow-300">[!] Testing combinations: {(progress * 12345).toLocaleString()}/sec</div>
                {crackedPasswords.map((item, idx) => (
                  <div key={idx} className="text-green-400 animate-pulse">
                    [+] CRACKED: {item.hash}:{item.password}
                  </div>
                ))}
              </>
            )}
            {progress === 100 && (
              <div className="text-green-400 font-bold mt-2 animate-pulse">
                [✓] ATTACK COMPLETE - All hashes cracked successfully!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HashcatUI;
