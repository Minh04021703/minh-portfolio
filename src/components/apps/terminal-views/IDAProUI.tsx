import React, { useState, useEffect } from "react";

interface IDAProUIProps {
  onBack: () => void;
}

const IDAProUI: React.FC<IDAProUIProps> = ({ onBack }) => {
  const [isDecompiling, setIsDecompiling] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showAssembly, setShowAssembly] = useState(false);

  useEffect(() => {
    if (isDecompiling && progress < 100) {
      const timer = setInterval(() => {
        setProgress(prev => {
          const newProgress = Math.min(prev + 5, 100);
          if (newProgress === 100) {
            setTimeout(() => setShowAssembly(true), 500);
          }
          return newProgress;
        });
      }, 200);
      return () => clearInterval(timer);
    }
  }, [isDecompiling, progress]);

  const handleDecompile = () => {
    setIsDecompiling(true);
    setProgress(0);
    setShowAssembly(false);
  };

  return (
    <div className="h-full w-full bg-[#2b2b2b] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#1e1e1e] border-b border-[#3e3e3e]">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🔬</div>
          <div>
            <div className="text-blue-400 font-bold text-lg">IDA Pro - Disassembler</div>
            <div className="text-gray-500 text-xs">Malware Reverse Engineering</div>
          </div>
        </div>
        <button
          onClick={onBack}
          className="bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs px-4 py-1 rounded border border-blue-400 transition-colors"
        >
          ← EXIT
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-4">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* File Info */}
          <div className="bg-[#1e1e1e] border border-red-800 rounded-lg p-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
              <div className="text-red-400 font-bold text-base md:text-lg">🦠 Malware Sample Analysis</div>
              {!isDecompiling && !showAssembly && (
                <button
                  onClick={handleDecompile}
                  className="w-full md:w-auto bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold text-sm px-4 py-2 rounded-lg border-2 border-red-400 transition-all transform hover:scale-105"
                >
                  [ DECOMPILE BINARY ]
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 text-xs md:text-sm">
              <div>
                <div className="text-gray-500">Filename:</div>
                <div className="text-white font-mono">malware_sample.exe</div>
              </div>
              <div>
                <div className="text-gray-500">File Size:</div>
                <div className="text-white font-mono">847 KB</div>
              </div>
              <div>
                <div className="text-gray-500">SHA-256:</div>
                <div className="text-yellow-400 font-mono text-xs truncate">3a6f2e8c9b1d4e7a...</div>
              </div>
              <div>
                <div className="text-gray-500">Detection:</div>
                <div className="text-red-400 font-bold">Trojan.GenericKD</div>
              </div>
            </div>
          </div>

          {/* Loading Bar */}
          {isDecompiling && progress < 100 && (
            <div className="bg-[#1e1e1e] border border-yellow-700 rounded-lg p-4">
              <div className="text-yellow-400 font-bold mb-3">⚙ Decompiling Binary...</div>
              <div className="w-full bg-[#2b2b2b] rounded-full h-8 overflow-hidden border border-blue-700">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-300 flex items-center justify-center text-white font-bold text-sm"
                  style={{ width: `${progress}%` }}
                >
                  {progress}%
                </div>
              </div>
              <div className="text-gray-400 text-xs mt-2">
                Analyzing PE structure, parsing opcodes, identifying functions...
              </div>
            </div>
          )}

          {/* Disassembly View */}
          {showAssembly && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
                <div className="bg-[#1e1e1e] border border-purple-700 rounded-lg p-3">
                  <div className="text-purple-400 text-sm font-bold mb-2">📋 Functions</div>
                  <div className="space-y-1 text-xs font-mono">
                    <div className="text-green-400 bg-[#2b2b2b] px-2 py-1 rounded">▶ start</div>
                    <div className="text-gray-400 hover:bg-[#2b2b2b] px-2 py-1 rounded cursor-pointer">main</div>
                    <div className="text-gray-400 hover:bg-[#2b2b2b] px-2 py-1 rounded cursor-pointer">connect_c2</div>
                    <div className="text-red-400 hover:bg-[#2b2b2b] px-2 py-1 rounded cursor-pointer">⚠ inject_dll</div>
                    <div className="text-red-400 hover:bg-[#2b2b2b] px-2 py-1 rounded cursor-pointer">⚠ steal_data</div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] border border-cyan-700 rounded-lg p-3">
                  <div className="text-cyan-400 text-sm font-bold mb-2">🔗 Imports</div>
                  <div className="space-y-1 text-xs font-mono text-gray-400">
                    <div>kernel32.dll</div>
                    <div>ntdll.dll</div>
                    <div>ws2_32.dll</div>
                    <div className="text-red-400">wininet.dll</div>
                  </div>
                </div>
                <div className="bg-[#1e1e1e] border border-orange-700 rounded-lg p-3">
                  <div className="text-orange-400 text-sm font-bold mb-2">🌐 Strings</div>
                  <div className="space-y-1 text-xs font-mono">
                    <div className="text-red-400">c2-server.evil.com</div>
                    <div className="text-gray-400">POST /upload</div>
                    <div className="text-gray-400">Mozilla/5.0</div>
                    <div className="text-yellow-400">password.txt</div>
                  </div>
                </div>
              </div>

              {/* Assembly Code View */}
              <div className="bg-[#1e1e1e] border border-green-700 rounded-lg overflow-hidden">
                <div className="bg-[#252525] px-4 py-2 border-b border-green-700 flex items-center justify-between">
                  <div className="text-green-400 font-bold">⚡ Disassembly - start()</div>
                  <div className="text-gray-500 text-xs">Address: 0x00401000</div>
                </div>
                <div className="p-4 font-mono text-xs overflow-auto max-h-96">
                  <table className="w-full">
                    <tbody className="space-y-1">
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">00401000</td>
                        <td className="pr-4 text-gray-600">55</td>
                        <td className="pr-4 text-yellow-300">push</td>
                        <td className="text-pink-400">ebp</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">00401001</td>
                        <td className="pr-4 text-gray-600">8B EC</td>
                        <td className="pr-4 text-yellow-300">mov</td>
                        <td className="text-pink-400">ebp, esp</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">00401003</td>
                        <td className="pr-4 text-gray-600">83 EC 20</td>
                        <td className="pr-4 text-yellow-300">sub</td>
                        <td className="text-pink-400">esp, 20h</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">00401006</td>
                        <td className="pr-4 text-gray-600">E8 45 12 00 00</td>
                        <td className="pr-4 text-green-400">call</td>
                        <td className="text-purple-400">connect_c2</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b] bg-red-900/20">
                        <td className="pr-4 text-cyan-400">0040100B</td>
                        <td className="pr-4 text-gray-600">6A 00</td>
                        <td className="pr-4 text-red-400">push</td>
                        <td className="text-pink-400">0</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b] bg-red-900/20">
                        <td className="pr-4 text-cyan-400">0040100D</td>
                        <td className="pr-4 text-gray-600">E8 89 34 00 00</td>
                        <td className="pr-4 text-red-400">call</td>
                        <td className="text-red-300">inject_dll ; MALICIOUS</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">00401012</td>
                        <td className="pr-4 text-gray-600">85 C0</td>
                        <td className="pr-4 text-yellow-300">test</td>
                        <td className="text-pink-400">eax, eax</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">00401014</td>
                        <td className="pr-4 text-gray-600">74 0A</td>
                        <td className="pr-4 text-yellow-300">jz</td>
                        <td className="text-purple-400">short loc_401020</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b] bg-red-900/20">
                        <td className="pr-4 text-cyan-400">00401016</td>
                        <td className="pr-4 text-gray-600">E8 F2 56 00 00</td>
                        <td className="pr-4 text-red-400">call</td>
                        <td className="text-red-300">steal_data ; MALICIOUS</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">0040101B</td>
                        <td className="pr-4 text-gray-600">8B E5</td>
                        <td className="pr-4 text-yellow-300">mov</td>
                        <td className="text-pink-400">esp, ebp</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">0040101D</td>
                        <td className="pr-4 text-gray-600">5D</td>
                        <td className="pr-4 text-yellow-300">pop</td>
                        <td className="text-pink-400">ebp</td>
                      </tr>
                      <tr className="text-gray-400 hover:bg-[#2b2b2b]">
                        <td className="pr-4 text-cyan-400">0040101E</td>
                        <td className="pr-4 text-gray-600">C3</td>
                        <td className="pr-4 text-yellow-300">retn</td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Analysis Results */}
              <div className="bg-red-900/30 border-2 border-red-600 rounded-lg p-3 md:p-4">
                <div className="text-red-400 font-bold text-base md:text-lg mb-3">⚠️ THREAT ANALYSIS COMPLETE</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 text-xs md:text-sm">
                  <div>
                    <div className="text-gray-400">Behavior:</div>
                    <div className="text-white">Remote Access Trojan (RAT)</div>
                  </div>
                  <div>
                    <div className="text-gray-400">C2 Server:</div>
                    <div className="text-red-400 font-mono truncate">c2-server.evil.com:443</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Capabilities:</div>
                    <div className="text-white">DLL Injection, Data Exfiltration</div>
                  </div>
                  <div>
                    <div className="text-gray-400">Risk Level:</div>
                    <div className="text-red-400 font-bold">CRITICAL</div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default IDAProUI;
