import React, { useState, useEffect } from "react";

interface GoPhishUIProps {
  onBack: () => void;
}

interface Event {
  time: string;
  email: string;
  status: string;
  ip: string;
}

const GoPhishUI: React.FC<GoPhishUIProps> = ({ onBack }) => {
  const [isCampaignRunning, setIsCampaignRunning] = useState(false);
  const [emailsSent, setEmailsSent] = useState(0);
  const [emailsOpened, setEmailsOpened] = useState(0);
  const [clicked, setClicked] = useState(0);
  const [submitted, setSubmitted] = useState(0);
  const [events, setEvents] = useState<Event[]>([]);

  const targetEmails = [
    { email: "john.doe@company.com", ip: "192.168.1.45" },
    { email: "sarah.smith@company.com", ip: "192.168.1.78" },
    { email: "mike.johnson@company.com", ip: "192.168.1.92" },
    { email: "emily.brown@company.com", ip: "192.168.1.134" },
    { email: "david.wilson@company.com", ip: "192.168.1.201" },
  ];

  useEffect(() => {
    if (isCampaignRunning) {
      const timer = setInterval(() => {
        if (emailsSent < 5) {
          const target = targetEmails[emailsSent];
          setEmailsSent(prev => prev + 1);
          setEvents(prev => [{
            time: new Date().toLocaleTimeString(),
            email: target.email,
            status: "Email Sent",
            ip: target.ip
          }, ...prev]);

          // Random delays for opens/clicks/submissions
          setTimeout(() => {
            if (Math.random() > 0.3) {
              setEmailsOpened(prev => prev + 1);
              setEvents(prev => [{
                time: new Date().toLocaleTimeString(),
                email: target.email,
                status: "Email Opened",
                ip: target.ip
              }, ...prev]);

              setTimeout(() => {
                if (Math.random() > 0.4) {
                  setClicked(prev => prev + 1);
                  setEvents(prev => [{
                    time: new Date().toLocaleTimeString(),
                    email: target.email,
                    status: "Link Clicked",
                    ip: target.ip
                  }, ...prev]);

                  setTimeout(() => {
                    if (Math.random() > 0.5) {
                      setSubmitted(prev => prev + 1);
                      setEvents(prev => [{
                        time: new Date().toLocaleTimeString(),
                        email: target.email,
                        status: "Credentials Submitted",
                        ip: target.ip
                      }, ...prev]);
                    }
                  }, 2000);
                }
              }, 1500);
            }
          }, 1000);
        }
      }, 2000);

      return () => clearInterval(timer);
    }
  }, [isCampaignRunning, emailsSent]);

  const handleLaunchCampaign = () => {
    setIsCampaignRunning(true);
    setEmailsSent(0);
    setEmailsOpened(0);
    setClicked(0);
    setSubmitted(0);
    setEvents([]);
  };

  return (
    <div className="h-full w-full bg-gradient-to-br from-blue-900 to-gray-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-blue-700 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">🎣</span>
          </div>
          <div>
            <div className="text-blue-300 font-bold text-lg">GoPhish</div>
            <div className="text-gray-400 text-xs">Phishing Campaign Dashboard</div>
          </div>
        </div>
        <button
          onClick={onBack}
          className="bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs px-4 py-2 rounded-lg border border-blue-400 transition-colors"
        >
          ← EXIT
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Launch Button */}
          {!isCampaignRunning && (
            <div className="flex justify-center">
              <button
                onClick={handleLaunchCampaign}
                className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-bold text-sm md:text-base px-4 py-2 rounded-lg border-2 border-orange-400 transition-all transform hover:scale-105 shadow-lg"
              >
                [ LAUNCH CAMPAIGN ]
              </button>
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-gradient-to-br from-blue-800 to-blue-900 border-2 border-blue-600 rounded-xl p-3 sm:p-4 shadow-lg">
              <div className="text-blue-300 text-xs sm:text-sm mb-1">Emails Sent</div>
              <div className="text-white text-2xl sm:text-4xl font-bold">{emailsSent}</div>
            </div>
            <div className="bg-gradient-to-br from-green-800 to-green-900 border-2 border-green-600 rounded-xl p-3 sm:p-4 shadow-lg">
              <div className="text-green-300 text-xs sm:text-sm mb-1">Opened</div>
              <div className="text-white text-2xl sm:text-4xl font-bold">{emailsOpened}</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-800 to-yellow-900 border-2 border-yellow-600 rounded-xl p-3 sm:p-4 shadow-lg">
              <div className="text-yellow-300 text-xs sm:text-sm mb-1">Clicked</div>
              <div className="text-white text-2xl sm:text-4xl font-bold">{clicked}</div>
            </div>
            <div className="bg-gradient-to-br from-red-800 to-red-900 border-2 border-red-600 rounded-xl p-3 sm:p-4 shadow-lg">
              <div className="text-red-300 text-xs sm:text-sm mb-1">Submitted Data</div>
              <div className="text-white text-2xl sm:text-4xl font-bold">{submitted}</div>
            </div>
          </div>

          {/* Campaign Info */}
          <div className="bg-gray-800 border border-blue-700 rounded-xl p-6 shadow-lg">
            <div className="text-blue-300 font-bold text-lg mb-4">📧 Campaign Details</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
              <div>
                <div className="text-gray-400">Campaign Name:</div>
                <div className="text-white font-mono">IT Security Update 2026</div>
              </div>
              <div>
                <div className="text-gray-400">Status:</div>
                <div className={`font-bold ${isCampaignRunning ? 'text-green-400 animate-pulse' : 'text-gray-500'}`}>
                  {isCampaignRunning ? '● RUNNING' : '○ IDLE'}
                </div>
              </div>
              <div>
                <div className="text-gray-400">From Address:</div>
                <div className="text-white font-mono">it-security@company.com</div>
              </div>
              <div>
                <div className="text-gray-400">Landing Page:</div>
                <div className="text-blue-400 font-mono">https://company-portal.phish</div>
              </div>
            </div>
          </div>

          {/* Recent Events Table */}
          <div className="bg-gray-800 border border-blue-700 rounded-xl overflow-hidden shadow-lg">
            <div className="bg-gray-900 px-6 py-3 border-b border-blue-700">
              <div className="text-blue-300 font-bold">🕒 Recent Events</div>
            </div>
            <div className="overflow-auto max-h-96">
              <table className="w-full text-xs sm:text-sm">
                <thead className="bg-gray-900 text-gray-400 sticky top-0">
                  <tr>
                    <th className="px-2 sm:px-6 py-2 sm:py-3 text-left">Time</th>
                    <th className="px-2 sm:px-6 py-2 sm:py-3 text-left hidden sm:table-cell">Email</th>
                    <th className="px-2 sm:px-6 py-2 sm:py-3 text-left">Event</th>
                    <th className="px-2 sm:px-6 py-2 sm:py-3 text-left hidden md:table-cell">IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {events.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                        No events yet. Launch a campaign to begin tracking.
                      </td>
                    </tr>
                  ) : (
                    events.map((event, idx) => (
                      <tr key={idx} className="hover:bg-gray-700/50 transition-colors">
                        <td className="px-2 sm:px-6 py-2 sm:py-3 text-gray-300 font-mono text-xs">{event.time}</td>
                        <td className="px-2 sm:px-6 py-2 sm:py-3 text-blue-400 font-mono text-xs hidden sm:table-cell">{event.email}</td>
                        <td className="px-2 sm:px-6 py-2 sm:py-3">
                          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-bold ${
                            event.status === 'Email Sent' ? 'bg-blue-900 text-blue-300' :
                            event.status === 'Email Opened' ? 'bg-green-900 text-green-300' :
                            event.status === 'Link Clicked' ? 'bg-yellow-900 text-yellow-300' :
                            'bg-red-900 text-red-300'
                          }`}>
                            {event.status}
                          </span>
                        </td>
                        <td className="px-2 sm:px-6 py-2 sm:py-3 text-gray-400 font-mono text-xs hidden md:table-cell">{event.ip}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoPhishUI;
