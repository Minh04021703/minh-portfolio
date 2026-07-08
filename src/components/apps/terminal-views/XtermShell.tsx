import React, { useEffect, useRef } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";

interface XtermShellProps {
  onNavigate: (view: string, targetId?: string) => void;
}

const XtermShell: React.FC<XtermShellProps> = ({ onNavigate }) => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<Terminal | null>(null);
  const currentLineRef = useRef<string>("");

  useEffect(() => {
    if (!terminalRef.current) return;
    
    // Clear any ghost elements from React Strict Mode's first pass
    terminalRef.current.innerHTML = "";

    // Initialize xterm.js
    const term = new Terminal({
      cursorBlink: true,
      fontFamily: '"Cascadia Code", Menlo, Monaco, "Courier New", monospace',
      fontSize: 14,
      theme: {
        background: "#0d1117",
        foreground: "#c9d1d9",
        cursor: "#58a6ff",
        black: "#484f58",
        red: "#ff7b72",
        green: "#3fb950",
        yellow: "#d29922",
        blue: "#58a6ff",
        magenta: "#bc8cff",
        cyan: "#39c5cf",
        white: "#b1bac4",
        brightBlack: "#6e7681",
        brightRed: "#ffa198",
        brightGreen: "#56d364",
        brightYellow: "#e3b341",
        brightBlue: "#79c0ff",
        brightMagenta: "#d2a8ff",
        brightCyan: "#56d4dd",
        brightWhite: "#f0f6fc",
      },
      cols: 80,
      rows: 24,
    });

    term.open(terminalRef.current);
    xtermRef.current = term;

    // Load FitAddon for responsive sizing
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    fitAddon.fit();

    // Responsive ASCII Banner
    const isMobile = window.innerWidth < 640;
    
    if (isMobile) {
      // Mobile-friendly compact banner
      term.writeln("\x1b[1;36m");
      term.writeln("  ╔═══════════════════════════╗");
      term.writeln("  ║     [ MINH OS v2.0 ]      ║");
      term.writeln("  ║  Cyber Security Terminal  ║");
      term.writeln("  ╚═══════════════════════════╝");
      term.writeln("\x1b[0m");
    } else {
      // Desktop epic ASCII banner
      term.writeln("\x1b[1;36m");
      term.writeln("  ███╗   ███╗██╗███╗   ██╗██╗  ██╗     ██████╗ ███████╗");
      term.writeln("  ████╗ ████║██║████╗  ██║██║  ██║    ██╔═══██╗██╔════╝");
      term.writeln("  ██╔████╔██║██║██╔██╗ ██║███████║    ██║   ██║███████╗");
      term.writeln("  ██║╚██╔╝██║██║██║╚██╗██║██╔══██║    ██║   ██║╚════██║");
      term.writeln("  ██║ ╚═╝ ██║██║██║ ╚████║██║  ██║    ╚██████╔╝███████║");
      term.writeln("  ╚═╝     ╚═╝╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝     ╚═════╝ ╚══════╝");
      term.writeln("\x1b[0m");
      term.writeln("\x1b[1;32m          Cyber Security Portfolio Terminal v2.0\x1b[0m");
      term.writeln("\x1b[90m          ════════════════════════════════════════\x1b[0m");
    }
    
    term.writeln("");
    term.writeln("\x1b[1;33m[*] Type 'help' to see available commands.\x1b[0m");
    term.writeln("");

    // Handle window resize
    const handleResize = () => {
      fitAddon.fit();
    };
    window.addEventListener('resize', handleResize);

    // Show prompt
    const prompt = () => {
      term.write("\x1b[1;32mMin_h042@kali:~$ \x1b[0m");
    };
    prompt();

    // Command handlers
    const commands: Record<string, () => void> = {
      help: () => {
        const isMobile = window.innerWidth < 640;
        
        if (isMobile) {
          term.writeln("\r\n\x1b[1;33m--- AVAILABLE COMMANDS ---\x1b[0m");
          term.writeln("");
          term.writeln("\x1b[1;36m[Basic Commands]\x1b[0m");
          term.writeln("  \x1b[32mwhoami\x1b[0m   - User profile");
          term.writeln("  \x1b[32mscan\x1b[0m     - Nmap port scan");
          term.writeln("  \x1b[32mskills\x1b[0m   - Technical skills");
          term.writeln("  \x1b[32mprojects\x1b[0m - Cyber projects");
          term.writeln("  \x1b[32mcontact\x1b[0m  - Contact info");
          term.writeln("  \x1b[32mclear\x1b[0m    - Clear screen");
          term.writeln("  \x1b[32mhelp\x1b[0m     - This message");
          term.writeln("");
          term.writeln("\x1b[1;35m[Interactive]\x1b[0m");
          term.writeln("  \x1b[35mtest\x1b[0m     - Exploit mode");
          term.writeln("  \x1b[35mreplay\x1b[0m   - Terminal replay");
          term.writeln("");
          term.writeln("\x1b[90mType 1-6 for projects\x1b[0m");
          term.writeln("");
        } else {
          term.writeln("\r\n\x1b[1;33m╔════════════════════════════════════════════════════════════╗\x1b[0m");
          term.writeln("\x1b[1;33m║  AVAILABLE COMMANDS                                        ║\x1b[0m");
          term.writeln("\x1b[1;33m╚════════════════════════════════════════════════════════════╝\x1b[0m");
          term.writeln("");
          term.writeln("\x1b[1;36m[Basic Commands]\x1b[0m");
          term.writeln("  \x1b[32mwhoami\x1b[0m      - Display user profile information");
          term.writeln("  \x1b[32mscan\x1b[0m        - Run a simulated Nmap port scan");
          term.writeln("  \x1b[32mskills\x1b[0m      - List technical skills & expertise");
          term.writeln("  \x1b[32mprojects\x1b[0m    - Show cyber security projects (with IDs)");
          term.writeln("  \x1b[32mcontact\x1b[0m     - Display contact information");
          term.writeln("  \x1b[32mclear\x1b[0m       - Clear the terminal screen");
          term.writeln("  \x1b[32mhelp\x1b[0m        - Show this help message");
          term.writeln("");
          term.writeln("\x1b[1;35m[Interactive Modes]\x1b[0m");
          term.writeln("  \x1b[35mtest\x1b[0m        - Enter Interactive Exploit Mode (Hacker Typer)");
          term.writeln("  \x1b[35mreplay\x1b[0m      - Watch pre-recorded terminal session");
          term.writeln("");
          term.writeln("\x1b[1;90mTip: Type a project number (1-6) to view project details\x1b[0m");
          term.writeln("");
        }
      },
      whoami: () => {
        const isMobile = window.innerWidth < 640;
        
        if (isMobile) {
          term.writeln("\r\n\x1b[1;36m--- PROFILE ---\x1b[0m");
          term.writeln("\x1b[36mName:\x1b[0m     Nguyễn Anh Minh");
          term.writeln("\x1b[36mRole:\x1b[0m     Student");
          term.writeln("\x1b[36mField:\x1b[0m    Design | Cyber");
          term.writeln("\x1b[36mLocation:\x1b[0m Ho Chi Minh, VN");
          term.writeln("\x1b[36mWebsite:\x1b[0m  minh0402.id.vn");
          term.writeln("");
        } else {
          term.writeln("\r\n\x1b[1;36m╔════════════════════════════════════════════════════════════╗\x1b[0m");
          term.writeln("\x1b[1;36m║  PROFILE: Nguyễn Anh Minh                                  ║\x1b[0m");
          term.writeln("\x1b[1;36m╚════════════════════════════════════════════════════════════╝\x1b[0m");
          term.writeln("\x1b[36mRole:\x1b[0m        Multidisciplinary Student");
          term.writeln("\x1b[36mSpecialty:\x1b[0m   Designer | Cyber Security");
          term.writeln("\x1b[36mLocation:\x1b[0m    Ho Chi Minh City, Vietnam");
          term.writeln("\x1b[36mWebsite:\x1b[0m     minh0402.id.vn");
          term.writeln("\x1b[36mLecturer:\x1b[0m    Dr. Aksu Emirhan");
          term.writeln("");
        }
      },
      scan: () => {
        const isMobile = window.innerWidth < 640;
        
        term.writeln("\r\n\x1b[1;33m[*] Starting Nmap 7.94\x1b[0m");
        term.writeln("\x1b[33m[*] Scanning at " + new Date().toLocaleTimeString() + "\x1b[0m");
        term.writeln("");
        
        setTimeout(() => {
          term.writeln("\x1b[32m[+] Port 22/tcp\x1b[0m");
        }, 300);
        
        setTimeout(() => {
          term.writeln("\x1b[32m[+] Port 80/tcp\x1b[0m");
        }, 600);
        
        setTimeout(() => {
          term.writeln("\x1b[32m[+] Port 443/tcp\x1b[0m");
        }, 900);
        
        setTimeout(() => {
          term.writeln("\x1b[32m[+] Port 3000/tcp\x1b[0m");
        }, 1200);
        
        setTimeout(() => {
          term.writeln("");
          
          if (isMobile) {
            term.writeln("\x1b[1;36mScan Results:\x1b[0m");
            term.writeln("\x1b[32m22/tcp - ssh\x1b[0m");
            term.writeln("\x1b[32m80/tcp - http\x1b[0m");
            term.writeln("\x1b[32m443/tcp - ssl/https\x1b[0m");
            term.writeln("\x1b[32m3000/tcp - node.js\x1b[0m");
          } else {
            term.writeln("\x1b[1;36mNmap scan report for portfolio.minh0402.id.vn (192.168.1.100)\x1b[0m");
            term.writeln("\x1b[36mPORT     STATE  SERVICE     VERSION\x1b[0m");
            term.writeln("\x1b[32m22/tcp   open   ssh         OpenSSH 8.9p1\x1b[0m");
            term.writeln("\x1b[32m80/tcp   open   http        nginx 1.24.0\x1b[0m");
            term.writeln("\x1b[32m443/tcp  open   ssl/https   nginx 1.24.0\x1b[0m");
            term.writeln("\x1b[32m3000/tcp open   ppp         Node.js Express\x1b[0m");
          }
          
          term.writeln("");
          term.writeln("\x1b[33mScan complete\x1b[0m");
          term.writeln("");
          prompt();
        }, 1500);
        return;
      },
      skills: () => {
        const isMobile = window.innerWidth < 640;
        
        if (isMobile) {
          term.writeln("\r\n\x1b[1;35m--- SKILLS ---\x1b[0m");
          term.writeln("\x1b[36m[Design]\x1b[0m");
          term.writeln("  • Adobe Suite");
          term.writeln("  • Motion Graphics");
          term.writeln("  • 3D Mockups");
          term.writeln("");
          term.writeln("\x1b[36m[Development]\x1b[0m");
          term.writeln("  • React, Next.js, TS");
          term.writeln("  • Tailwind, Framer");
          term.writeln("  • Three.js, R3F");
          term.writeln("");
          term.writeln("\x1b[36m[Cyber Security]\x1b[0m");
          term.writeln("  • Pentesting (Kali)");
          term.writeln("  • Network Security");
          term.writeln("  • SIEM (Splunk, ELK)");
          term.writeln("");
        } else {
          term.writeln("\r\n\x1b[1;35m╔════════════════════════════════════════════════════════════╗\x1b[0m");
          term.writeln("\x1b[1;35m║  TECHNICAL SKILLS                                          ║\x1b[0m");
          term.writeln("\x1b[1;35m╚════════════════════════════════════════════════════════════╝\x1b[0m");
          term.writeln("\x1b[36m[Design]\x1b[0m");
          term.writeln("  • Adobe Creative Suite (Photoshop, Illustrator, After Effects)");
          term.writeln("  • Motion Graphics & Animation");
          term.writeln("  • Packaging & 3D Mockup Design");
          term.writeln("");
          term.writeln("\x1b[36m[Development]\x1b[0m");
          term.writeln("  • React.js, Next.js, TypeScript");
          term.writeln("  • TailwindCSS, Framer Motion");
          term.writeln("  • Three.js, React Three Fiber");
          term.writeln("");
          term.writeln("\x1b[36m[Cyber Security]\x1b[0m");
          term.writeln("  • Penetration Testing (Kali Linux)");
          term.writeln("  • Network Security & Ethical Hacking");
          term.writeln("  • SIEM Tools (Splunk, ELK Stack)");
          term.writeln("");
        }
      },
      projects: () => {
        const isMobile = window.innerWidth < 640;
        
        if (isMobile) {
          term.writeln("\r\n\x1b[1;33m--- CYBER PROJECTS ---\x1b[0m");
          term.writeln("");
          term.writeln("\x1b[1;32m[1] GoPhish\x1b[0m");
          term.writeln("    Phishing simulation");
          term.writeln("");
          term.writeln("\x1b[1;32m[2] VeraCrypt\x1b[0m");
          term.writeln("    AES-256 encryption");
          term.writeln("");
          term.writeln("\x1b[1;32m[3] Hashcat\x1b[0m");
          term.writeln("    Password cracking");
          term.writeln("");
          term.writeln("\x1b[1;32m[4] Splunk SIEM\x1b[0m");
          term.writeln("    Security analytics");
          term.writeln("");
          term.writeln("\x1b[1;32m[5] Selenium\x1b[0m");
          term.writeln("    Web scraping");
          term.writeln("");
          term.writeln("\x1b[1;32m[6] IDA Pro\x1b[0m");
          term.writeln("    Malware analysis");
          term.writeln("");
          term.writeln("\x1b[90mType 1-6 to view\x1b[0m");
          term.writeln("");
        } else {
          term.writeln("\r\n\x1b[1;33m╔════════════════════════════════════════════════════════════╗\x1b[0m");
          term.writeln("\x1b[1;33m║  CYBER SECURITY PROJECTS                                   ║\x1b[0m");
          term.writeln("\x1b[1;33m╚════════════════════════════════════════════════════════════╝\x1b[0m");
          term.writeln("");
          term.writeln("\x1b[1;32m[1] GoPhish - Social Engineering Simulation\x1b[0m");
          term.writeln("    Campaign-based phishing attack simulation with email tracking");
          term.writeln("    and credential harvesting dashboard.");
          term.writeln("");
          term.writeln("\x1b[1;32m[2] VeraCrypt & PCI-DSS Encryption Implementation\x1b[0m");
          term.writeln("    Enterprise-grade data encryption using AES-256 standards");
          term.writeln("    compliant with Payment Card Industry requirements.");
          term.writeln("");
          term.writeln("\x1b[1;32m[3] Hashcat - Password Cracking & Tor Network\x1b[0m");
          term.writeln("    Brute-force password recovery with NTLM hash cracking");
          term.writeln("    and anonymous routing through Tor circuit.");
          term.writeln("");
          term.writeln("\x1b[1;32m[4] Splunk SIEM - Security Event Analysis\x1b[0m");
          term.writeln("    Real-time threat detection and log analysis dashboard");
          term.writeln("    with automated security alert correlation.");
          term.writeln("");
          term.writeln("\x1b[1;32m[5] Python Selenium - Web Scraping & OSINT\x1b[0m");
          term.writeln("    Automated data extraction and open-source intelligence");
          term.writeln("    gathering using browser automation techniques.");
          term.writeln("");
          term.writeln("\x1b[1;32m[6] IDA Pro - Malware Reverse Engineering\x1b[0m");
          term.writeln("    Disassembly and static analysis of malicious executables");
          term.writeln("    with C2 server detection and behavior mapping.");
          term.writeln("");
          term.writeln("\x1b[90m→ Type a number (1-6) to view project details (Coming Soon)\x1b[0m");
          term.writeln("");
        }
      },
      contact: () => {
        const isMobile = window.innerWidth < 640;
        
        if (isMobile) {
          term.writeln("\r\n\x1b[1;36m--- CONTACT ---\x1b[0m");
          term.writeln("\x1b[36mEmail:\x1b[0m");
          term.writeln("  anhminh200437");
          term.writeln("  @gmail.com");
          term.writeln("\x1b[36mInstagram:\x1b[0m @min_h042");
          term.writeln("\x1b[36mWhatsApp:\x1b[0m");
          term.writeln("  +84 347 002 964");
          term.writeln("\x1b[36mWeChat:\x1b[0m @minh_wechat");
          term.writeln("");
        } else {
          term.writeln("\r\n\x1b[1;36m╔════════════════════════════════════════════════════════════╗\x1b[0m");
          term.writeln("\x1b[1;36m║  CONTACT INFORMATION                                       ║\x1b[0m");
          term.writeln("\x1b[1;36m╚════════════════════════════════════════════════════════════╝\x1b[0m");
          term.writeln("\x1b[36mEmail:\x1b[0m       anhminh200437@gmail.com");
          term.writeln("\x1b[36mInstagram:\x1b[0m   @min_h042");
          term.writeln("\x1b[36mWhatsApp:\x1b[0m    +84 347 002 964");
          term.writeln("\x1b[36mWeChat:\x1b[0m      u.wechat.com/kKnb6u2ahXr-imoj3R-z8eQ");
          term.writeln("");
        }
      },
      clear: () => {
        term.clear();
      },
      test: () => {
        term.writeln("\r\n\x1b[1;35m[*] Launching Interactive Exploit Mode...\x1b[0m");
        term.writeln("\x1b[35m[*] Initializing payload injection framework...\x1b[0m");
        term.writeln("");
        setTimeout(() => {
          onNavigate("hackertyper");
        }, 500);
      },
      "1": () => {
        term.writeln("\r\n\x1b[1;32m[*] Loading Project #1: GoPhish...\x1b[0m");
        setTimeout(() => {
          onNavigate("project", "cyber-001");
        }, 300);
      },
      "2": () => {
        term.writeln("\r\n\x1b[1;32m[*] Loading Project #2: VeraCrypt & PCI-DSS...\x1b[0m");
        setTimeout(() => {
          onNavigate("project", "cyber-002");
        }, 300);
      },
      "3": () => {
        term.writeln("\r\n\x1b[1;32m[*] Loading Project #3: Hashcat & Tor...\x1b[0m");
        setTimeout(() => {
          onNavigate("project", "cyber-003");
        }, 300);
      },
      "4": () => {
        term.writeln("\r\n\x1b[1;32m[*] Loading Project #4: Splunk SIEM...\x1b[0m");
        setTimeout(() => {
          onNavigate("project", "cyber-004");
        }, 300);
      },
      "5": () => {
        term.writeln("\r\n\x1b[1;32m[*] Loading Project #5: Python Selenium...\x1b[0m");
        setTimeout(() => {
          onNavigate("project", "cyber-005");
        }, 300);
      },
      "6": () => {
        term.writeln("\r\n\x1b[1;32m[*] Loading Project #6: IDA Pro...\x1b[0m");
        setTimeout(() => {
          onNavigate("project", "cyber-006");
        }, 300);
      },
      replay: () => {
        term.writeln("\r\n\x1b[1;32mThank you for viewing my projects. I look forward to connecting with you!\x1b[0m\r\n");
        term.writeln("");
        prompt();
      },
    };

    // Handle keyboard input
    term.onData((data) => {
      const code = data.charCodeAt(0);

      // Handle Enter key
      if (code === 13) {
        const command = currentLineRef.current.trim().toLowerCase();
        term.writeln("");

        if (command) {
          if (commands[command]) {
            commands[command]();
            if (command !== "scan" && command !== "test" && command !== "replay" && !["1", "2", "3", "4", "5", "6"].includes(command)) {
              prompt();
            }
          } else {
            term.writeln(`\x1b[31mbash: ${command}: command not found\x1b[0m`);
            term.writeln("\x1b[33mType 'help' for available commands.\x1b[0m");
            term.writeln("");
            prompt();
          }
        } else {
          prompt();
        }

        currentLineRef.current = "";
        return;
      }

      // Handle Backspace
      if (code === 127) {
        if (currentLineRef.current.length > 0) {
          currentLineRef.current = currentLineRef.current.slice(0, -1);
          term.write("\b \b");
        }
        return;
      }

      // Handle Ctrl+C
      if (code === 3) {
        term.writeln("^C");
        currentLineRef.current = "";
        prompt();
        return;
      }

      // Handle Ctrl+L (clear)
      if (code === 12) {
        term.clear();
        prompt();
        currentLineRef.current = "";
        return;
      }

      // Handle printable characters
      if (code >= 32 && code <= 126) {
        currentLineRef.current += data;
        term.write(data);
      }
    });

    // FORCE FOCUS with multiple fallbacks
    term.focus();
    setTimeout(() => term.focus(), 100);

    // CLEANUP FUNCTION (CRITICAL)
    return () => {
      window.removeEventListener('resize', handleResize);
      term.dispose();
    };
  }, [onNavigate]);

  return (
    <div
      className="w-full h-full"
      style={{ padding: "10px" }}
    >
      <div ref={terminalRef} className="w-full h-full" />
    </div>
  );
};

export default React.memo(XtermShell);
