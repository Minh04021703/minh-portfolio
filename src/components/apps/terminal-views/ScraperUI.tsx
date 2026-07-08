import React, { useState } from "react";

interface ScraperUIProps {
  onBack: () => void;
}

const ScraperUI: React.FC<ScraperUIProps> = ({ onBack }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [extractedData, setExtractedData] = useState("");
  const [progress, setProgress] = useState(0);

  const pythonCode = `# OSINT Recon Script - Target: admin-portal.local
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
import json, time, requests

# Bypass Cloudflare Protection
opts = Options()
opts.add_argument("--headless")
opts.add_argument("--disable-blink-features=AutomationControlled")
driver = webdriver.Chrome(options=opts)

# Target URL
target = "https://admin-portal.local/employees"
driver.get(target)

# Extract hidden form fields
csrf_token = driver.find_element_by_id("csrf_token").get_attribute("value")
print(f"[!] CSRF Token: {csrf_token}")

# Scrape employee directory
employees = []
for elem in driver.find_elements_by_class("employee-card"):
    name = elem.find_element_by_class("name").text
    email = elem.find_element_by_class("email").text
    role = elem.find_element_by_class("role").text
    employees.append({"name": name, "email": email, "role": role})

# Extract API key from JavaScript
scripts = driver.find_elements_by_tag("script")
for script in scripts:
    if "API_KEY" in script.get_attribute("innerHTML"):
        api_key = script.get_attribute("innerHTML").split('"')[1]
        print(f"[!] Leaked API Key: {api_key}")

# Export data
with open("osint_data.json", "w") as f:
    json.dump({"employees": employees, "api_key": api_key}, f)

print("[✓] Recon complete. Data exported.")
driver.quit()`;

  const startRecon = () => {
    setIsRunning(true);
    setLogs([]);
    setExtractedData("");
    setProgress(0);

    const logSequence = [
      { delay: 200, text: "[*] Initializing headless browser...", progress: 10 },
      { delay: 600, text: "[*] Loading Selenium WebDriver...", progress: 20 },
      { delay: 1000, text: "[+] Chrome driver v120.0.6099 initialized", progress: 30 },
      { delay: 1400, text: "[*] Bypassing Cloudflare protection...", progress: 40 },
      { delay: 1900, text: "[+] User-Agent spoofed: Mozilla/5.0 (Windows NT 10.0)", progress: 50 },
      { delay: 2400, text: "[*] Connecting to target: admin-portal.local...", progress: 60 },
      { delay: 2900, text: "[*] Scraping DOM elements...", progress: 70 },
      { delay: 3400, text: "[!] Found hidden input field: CSRF_TOKEN", progress: 75 },
      { delay: 3800, text: "[+] CSRF Token: 8f7a3c9d2e1b4a6f5e8c9b2a1d3e7f4c", progress: 80 },
      { delay: 4300, text: "[*] Extracting employee directory...", progress: 85 },
      { delay: 4800, text: "[+] Found 12 employee records", progress: 90 },
      { delay: 5300, text: "[!] Detected JavaScript API key in source", progress: 95 },
      { delay: 5800, text: "[+] API Key: sk_live_4f8a9c3b2d1e6f7a8c9b3e2d1f4a7c9b", progress: 98 },
      { delay: 6300, text: "[✓] Recon complete. Data exported to osint_data.json", progress: 100 },
    ];

    logSequence.forEach(({ delay, text, progress: p }) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, text]);
        setProgress(p);
        
        // Auto-scroll logs
        const consoleDiv = document.getElementById("osint-console");
        if (consoleDiv) {
          consoleDiv.scrollTop = consoleDiv.scrollHeight;
        }
      }, delay);
    });

    // Show extracted data after completion
    setTimeout(() => {
      setExtractedData(`{
  "employees": [
    {"name": "Sarah Chen", "email": "s.chen@corp.local", "role": "Security Admin"},
    {"name": "Michael Torres", "email": "m.torres@corp.local", "role": "Network Engineer"},
    {"name": "Emily Rodriguez", "email": "e.rodriguez@corp.local", "role": "DevOps Lead"},
    {"name": "David Kim", "email": "d.kim@corp.local", "role": "System Architect"},
    {"name": "Jessica Martinez", "email": "j.martinez@corp.local", "role": "Database Admin"},
    {"name": "Ryan O'Connor", "email": "r.oconnor@corp.local", "role": "Cloud Engineer"},
    {"name": "Amanda Lee", "email": "a.lee@corp.local", "role": "Security Analyst"},
    {"name": "Chris Walker", "email": "c.walker@corp.local", "role": "IT Manager"},
    {"name": "Nicole Anderson", "email": "n.anderson@corp.local", "role": "Compliance Officer"},
    {"name": "Brandon Scott", "email": "b.scott@corp.local", "role": "Penetration Tester"},
    {"name": "Sophia Taylor", "email": "s.taylor@corp.local", "role": "SOC Analyst"},
    {"name": "James Wilson", "email": "j.wilson@corp.local", "role": "Chief Security Officer"}
  ],
  "csrf_token": "8f7a3c9d2e1b4a6f5e8c9b2a1d3e7f4c",
  "api_key": "sk_live_4f8a9c3b2d1e6f7a8c9b3e2d1f4a7c9b",
  "timestamp": "2026-07-01T13:47:00Z",
  "target_domain": "admin-portal.local"
}`);
      setIsRunning(false);
    }, 6500);
  };

  return (
    <div className="h-full w-full bg-[#1e1e1e] flex flex-col overflow-hidden font-mono">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-[#3e3e3e]">
        <div className="flex items-center gap-3">
          <div className="text-cyan-400 font-bold text-sm">
            🔍 OSINT RECON TOOL
          </div>
          <div className="text-gray-500 text-xs">
            Python 3.11 • Selenium WebDriver
          </div>
        </div>
        <button
          onClick={onBack}
          className="bg-red-600 hover:bg-red-700 text-white text-xs px-4 py-1 rounded transition-colors"
        >
          ← EXIT
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Side - Code Editor */}
        <div className="flex-1 flex flex-col border-r border-[#3e3e3e] min-h-0">
          {/* Code Header */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#252526] border-b border-[#3e3e3e]">
            <div className="flex items-center gap-2">
              <span className="text-blue-400">📄</span>
              <span className="text-gray-300 text-sm">osint_recon.py</span>
            </div>
            <div className="text-xs text-gray-500">Python</div>
          </div>

          {/* Code Content */}
          <div className="flex-1 overflow-auto bg-[#1e1e1e] p-4">
            <pre className="text-xs leading-relaxed">
              <code className="text-gray-300">
                {pythonCode.split('\n').map((line, i) => (
                  <div key={i} className="flex">
                    <span className="text-gray-600 select-none mr-4 text-right" style={{ minWidth: '2rem' }}>
                      {i + 1}
                    </span>
                    <span className={
                      line.includes('import') || line.includes('from') ? 'text-purple-400' :
                      line.includes('def ') ? 'text-blue-400' :
                      line.includes('print') ? 'text-yellow-400' :
                      line.startsWith('#') ? 'text-green-500' :
                      line.includes('"') || line.includes("'") ? 'text-orange-400' :
                      'text-gray-300'
                    }>
                      {line}
                    </span>
                  </div>
                ))}
              </code>
            </pre>
          </div>

          {/* Bottom Console */}
          <div className="h-64 border-t border-[#3e3e3e] flex flex-col">
            <div className="flex items-center justify-between px-4 py-1 bg-[#252526] border-b border-[#3e3e3e]">
              <div className="flex items-center gap-2">
                <span className="text-green-400">▶</span>
                <span className="text-gray-300 text-xs">Output Console</span>
              </div>
              {isRunning && (
                <div className="flex items-center gap-2">
                  <div className="w-32 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-cyan-500 transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-cyan-400 text-xs">{progress}%</span>
                </div>
              )}
            </div>
            <div 
              id="osint-console"
              className="flex-1 overflow-auto bg-black p-3 text-xs"
            >
              {logs.length === 0 ? (
                <div className="text-gray-600">
                  Ready to execute. Click [LAUNCH OSINT RECON] to begin...
                </div>
              ) : (
                logs.map((log, i) => (
                  <div key={i} className={
                    log.includes('[✓]') ? 'text-green-400' :
                    log.includes('[+]') ? 'text-cyan-400' :
                    log.includes('[!]') ? 'text-yellow-400' :
                    log.includes('[*]') ? 'text-blue-400' :
                    'text-gray-300'
                  }>
                    {log}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Side - Extracted Data */}
        <div className="w-full md:w-96 flex flex-col bg-[#252526] border-t md:border-t-0 md:border-l border-[#3e3e3e]">
          {/* Data Header */}
          <div className="px-4 py-2 bg-[#2d2d2d] border-b border-[#3e3e3e]">
            <div className="flex items-center gap-2">
              <span className="text-orange-400">📊</span>
              <span className="text-gray-300 text-sm font-bold">Extracted Data</span>
            </div>
          </div>

          {/* Launch Button */}
          <div className="p-3 md:p-4 border-b border-[#3e3e3e]">
            <button
              onClick={startRecon}
              disabled={isRunning}
              className={`w-full py-2 md:py-3 rounded font-bold text-xs md:text-sm transition-all ${
                isRunning
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg'
              }`}
            >
              {isRunning ? '⏳ IN PROGRESS...' : '🚀 LAUNCH OSINT RECON'}
            </button>
          </div>

          {/* Extracted JSON Data */}
          <div className="flex-1 overflow-auto p-4">
            {extractedData ? (
              <div className="bg-[#1e1e1e] rounded border border-green-800 p-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-green-400 text-xs font-bold">✓ osint_data.json</span>
                </div>
                <pre className="text-xs text-gray-300 overflow-auto">
                  {extractedData}
                </pre>
              </div>
            ) : (
              <div className="text-center text-gray-600 text-sm mt-8">
                <div className="text-4xl mb-3">🔒</div>
                <div>No data extracted yet</div>
                <div className="text-xs mt-2">Run the recon script to view results</div>
              </div>
            )}
          </div>

          {/* Stats Footer */}
          <div className="px-4 py-3 bg-[#2d2d2d] border-t border-[#3e3e3e] space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Status:</span>
              <span className={isRunning ? 'text-yellow-400' : extractedData ? 'text-green-400' : 'text-gray-500'}>
                {isRunning ? '⚡ Running' : extractedData ? '✓ Complete' : '⏸ Idle'}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Records Found:</span>
              <span className="text-cyan-400">{extractedData ? '12 employees' : '--'}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Secrets Leaked:</span>
              <span className="text-orange-400">{extractedData ? '2 (CSRF + API)' : '--'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScraperUI;
