import React, { useState, useEffect } from "react";

interface SplunkUIProps {
  onBack: () => void;
}

const SplunkUI: React.FC<SplunkUIProps> = ({ onBack }) => {
  const [isAttackActive, setIsAttackActive] = useState(false);
  const [alertLevel, setAlertLevel] = useState<"normal" | "warning" | "critical">("normal");
  const [eventsPerSec, setEventsPerSec] = useState(245);
  const [failedLogins, setFailedLogins] = useState(12);
  const [suspiciousIPs, setSuspiciousIPs] = useState(3);

  useEffect(() => {
    if (isAttackActive) {
      const interval = setInterval(() => {
        setEventsPerSec(prev => Math.min(prev + Math.floor(Math.random() * 500), 8500));
        setFailedLogins(prev => prev + Math.floor(Math.random() * 20));
        setSuspiciousIPs(prev => prev + Math.floor(Math.random() * 5));
        
        if (eventsPerSec > 3000) {
          setAlertLevel("warning");
        }
        if (eventsPerSec > 6000) {
          setAlertLevel("critical");
        }
      }, 500);

      return () => clearInterval(interval);
    }
  }, [isAttackActive, eventsPerSec]);

  const handleSimulateAttack = () => {
    setIsAttackActive(true);
    setAlertLevel("normal");
  };

  return (
    <div className="h-full w-full bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 bg-black border-b border-green-700 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="text-4xl">🔍</div>
          <div>
            <div className="text-green-400 font-bold text-xl">Splunk Enterprise Security</div>
            <div className="text-gray-400 text-xs">Security Information & Event Management</div>
          </div>
        </div>
        <button
          onClick={onBack}
          className="bg-green-600 hover:bg-green-700 text-white font-mono text-xs px-4 py-2 rounded-lg border border-green-400 transition-colors"
        >
          ← EXIT
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Attack Button */}
          {!isAttackActive && (
            <div className="flex justify-center">
              <button
                onClick={handleSimulateAttack}
                className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white font-bold text-sm md:text-base px-4 py-2 rounded-lg border-2 border-red-400 transition-all transform hover:scale-105 shadow-lg"
              >
                [ SIMULATE DDoS ATTACK ]
              </button>
            </div>
          )}

          {/* Alert Banner */}
          {isAttackActive && alertLevel === "critical" && (
            <div className="bg-red-900 border-2 border-red-500 rounded-lg p-4 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="text-4xl">🚨</div>
                <div>
                  <div className="text-red-300 font-bold text-xl">CRITICAL ALERT: DDoS Attack Detected!</div>
                  <div className="text-red-200 text-sm">Abnormal traffic spike from multiple IPs - Possible botnet activity</div>
                </div>
              </div>
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
            <div className={`border-2 rounded-xl p-3 md:p-4 shadow-lg transition-all ${
              alertLevel === "critical" ? "border-red-500 bg-red-900/50 animate-pulse" : 
              alertLevel === "warning" ? "border-yellow-500 bg-yellow-900/50" :
              "border-green-600 bg-green-900/50"
            }`}>
              <div className="text-gray-300 text-xs md:text-sm mb-1 truncate">Events/sec</div>
              <div className={`text-2xl md:text-4xl font-bold truncate ${
                alertLevel === "critical" ? "text-red-400" :
                alertLevel === "warning" ? "text-yellow-400" :
                "text-green-400"
              }`}>
                {eventsPerSec.toLocaleString()}
              </div>
            </div>
            <div className="bg-blue-900/50 border-2 border-blue-600 rounded-xl p-3 md:p-4 shadow-lg">
              <div className="text-blue-300 text-xs md:text-sm mb-1 truncate">Failed Logins</div>
              <div className="text-white text-2xl md:text-4xl font-bold truncate">{failedLogins}</div>
            </div>
            <div className="bg-purple-900/50 border-2 border-purple-600 rounded-xl p-3 md:p-4 shadow-lg">
              <div className="text-purple-300 text-xs md:text-sm mb-1 truncate">Suspicious IPs</div>
              <div className="text-white text-2xl md:text-4xl font-bold truncate">{suspiciousIPs}</div>
            </div>
            <div className="bg-orange-900/50 border-2 border-orange-600 rounded-xl p-3 md:p-4 shadow-lg">
              <div className="text-orange-300 text-xs md:text-sm mb-1 truncate">Blocked Requests</div>
              <div className="text-white text-2xl md:text-4xl font-bold truncate">{isAttackActive ? Math.floor(eventsPerSec * 0.8) : 0}</div>
            </div>
          </div>

          {/* Chart Visualization */}
          <div className="bg-gray-800 border border-green-700 rounded-xl p-6 shadow-lg">
            <div className="text-green-300 font-bold text-lg mb-4">📊 Real-Time Traffic Analysis</div>
            <div className="h-48 flex items-end gap-2">
              {Array.from({ length: 20 }).map((_, idx) => {
                const height = isAttackActive && idx > 10
                  ? Math.min(((eventsPerSec / 100) + (idx * 5)), 100)
                  : Math.random() * 30 + 10;
                const color = height > 80 ? "bg-red-500" : height > 50 ? "bg-yellow-500" : "bg-green-500";
                return (
                  <div
                    key={idx}
                    className={`flex-1 ${color} rounded-t transition-all duration-300`}
                    style={{ height: `${height}%` }}
                  />
                );
              })}
            </div>
          </div>

          {/* Security Events Table */}
          <div className="bg-gray-800 border border-green-700 rounded-xl overflow-hidden shadow-lg">
            <div className="bg-gray-900 px-6 py-3 border-b border-green-700">
              <div className="text-green-300 font-bold">⚠️ Security Events</div>
            </div>
            <div className="overflow-auto max-h-64">
              <table className="w-full text-sm">
                <thead className="bg-gray-900 text-gray-400 sticky top-0">
                  <tr>
                    <th className="px-4 py-2 text-left">Time</th>
                    <th className="px-4 py-2 text-left">Source IP</th>
                    <th className="px-4 py-2 text-left">Event</th>
                    <th className="px-4 py-2 text-left">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {isAttackActive ? (
                    <>
                      <tr className="hover:bg-gray-700/50 animate-pulse">
                        <td className="px-4 py-2 text-gray-300 font-mono">{new Date().toLocaleTimeString()}</td>
                        <td className="px-4 py-2 text-red-400 font-mono">203.0.113.45</td>
                        <td className="px-4 py-2 text-white">SYN Flood Detected</td>
                        <td className="px-4 py-2"><span className="bg-red-900 text-red-300 px-2 py-1 rounded-full text-xs font-bold">CRITICAL</span></td>
                      </tr>
                      <tr className="hover:bg-gray-700/50 animate-pulse">
                        <td className="px-4 py-2 text-gray-300 font-mono">{new Date().toLocaleTimeString()}</td>
                        <td className="px-4 py-2 text-red-400 font-mono">198.51.100.23</td>
                        <td className="px-4 py-2 text-white">Multiple Failed Auth</td>
                        <td className="px-4 py-2"><span className="bg-red-900 text-red-300 px-2 py-1 rounded-full text-xs font-bold">CRITICAL</span></td>
                      </tr>
                      <tr className="hover:bg-gray-700/50">
                        <td className="px-4 py-2 text-gray-300 font-mono">{new Date().toLocaleTimeString()}</td>
                        <td className="px-4 py-2 text-yellow-400 font-mono">192.0.2.78</td>
                        <td className="px-4 py-2 text-white">Port Scan Activity</td>
                        <td className="px-4 py-2"><span className="bg-yellow-900 text-yellow-300 px-2 py-1 rounded-full text-xs font-bold">WARNING</span></td>
                      </tr>
                    </>
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                        No critical events detected. System operating normally.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* System Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 border border-cyan-700 rounded-xl p-4">
              <div className="text-cyan-300 font-bold mb-3">�️ Indexer Status</div>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>CPU Usage:</span>
                  <span className="text-cyan-400">{isAttackActive ? "87%" : "23%"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Memory:</span>
                  <span className="text-cyan-400">{isAttackActive ? "14.2 GB" : "4.5 GB"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Disk I/O:</span>
                  <span className="text-cyan-400">{isAttackActive ? "HIGH" : "NORMAL"}</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-800 border border-purple-700 rounded-xl p-4">
              <div className="text-purple-300 font-bold mb-3">🔒 Threat Intelligence</div>
              <div className="space-y-2 text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>Known Malware IPs:</span>
                  <span className="text-red-400">{isAttackActive ? suspiciousIPs : 0}</span>
                </div>
                <div className="flex justify-between">
                  <span>Blocked C&C Servers:</span>
                  <span className="text-red-400">{isAttackActive ? "7" : "0"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Threat Score:</span>
                  <span className={isAttackActive ? "text-red-400 font-bold" : "text-green-400"}>
                    {isAttackActive ? "95/100" : "12/100"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SplunkUI;
