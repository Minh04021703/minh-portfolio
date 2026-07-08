import React, { useState, useEffect, useRef } from "react";

const EXPLOIT_SCRIPT = `import socket, struct, time
from cryptography.fernet import Fernet
from scapy.all import *

class AdvancedExploit:
    def __init__(self, target_ip, target_port):
        self.target = target_ip
        self.port = target_port
        self.key = Fernet.generate_key()
        self.cipher = Fernet(self.key)
        
    def scan_vulnerabilities(self):
        print("[*] Scanning target for known vulnerabilities...")
        vulnerable_ports = [21, 22, 23, 80, 443, 3389, 8080]
        
        for port in vulnerable_ports:
            try:
                sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                sock.settimeout(0.5)
                result = sock.connect_ex((self.target, port))
                if result == 0:
                    print(f"[+] Port {port} is OPEN - Potential entry point")
                sock.close()
            except Exception as e:
                continue
                
    def bypass_firewall(self):
        print("[*] Deploying TCP fragmentation to bypass firewall...")
        payload = b"\\x90" * 1024 + b"\\xcc\\xcc\\xcc\\xcc"
        
        # Craft malicious packet with polymorphic shellcode
        packet = IP(dst=self.target)/TCP(dport=self.port, flags="S")
        send(packet, verbose=0)
        
        print("[+] Firewall bypass successful. Establishing backdoor...")
        time.sleep(1.5)
        return True
        
    def exploit_buffer_overflow(self):
        print("[!] Triggering buffer overflow exploit...")
        
        # NOP sled + shellcode injection
        nop_sled = b"\\x90" * 2048
        shellcode = b"\\x31\\xc0\\x50\\x68\\x2f\\x2f\\x73\\x68"
        
        try:
            s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            s.connect((self.target, self.port))
            s.send(nop_sled + shellcode)
            
            print("[+] Memory corruption successful!")
            print("[+] Root shell obtained. Access level: SYSTEM")
            return True
        except Exception as e:
            print(f"[-] Exploit failed: {e}")
            return False
            
    def establish_persistence(self):
        print("[*] Installing rootkit for persistence...")
        commands = [
            "echo '* * * * * /tmp/.backdoor' >> /etc/crontab",
            "chmod +s /bin/bash",
            "useradd -o -u 0 ghost"
        ]
        
        for cmd in commands:
            print(f"[+] Executing: {cmd}")
            time.sleep(0.3)
            
        print("[+] Persistence established. Exfiltrating data...")
        
# Initialize exploit
exploit = AdvancedExploit("192.168.1.100", 443)
exploit.scan_vulnerabilities()
exploit.bypass_firewall()
exploit.exploit_buffer_overflow()
exploit.establish_persistence()

print("\\n[SUCCESS] Target compromised. Mission complete.")`;

const HackerTyper: React.FC = () => {
  const [displayedCode, setDisplayedCode] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();

      // Reveal 3-5 characters per keystroke
      const charsToReveal = Math.floor(Math.random() * 3) + 3;
      const newIndex = Math.min(currentIndex + charsToReveal, EXPLOIT_SCRIPT.length);

      setDisplayedCode(EXPLOIT_SCRIPT.substring(0, newIndex));
      setCurrentIndex(newIndex);

      // Auto-scroll to bottom
      if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full bg-black overflow-y-auto p-6 font-mono text-sm text-green-500 leading-relaxed"
    >
      <div className="text-gray-400 mb-4 animate-pulse">
        Mash your keyboard to execute exploit... (Press ESC to exit)
      </div>
      <pre className="whitespace-pre-wrap">{displayedCode}</pre>
      {currentIndex < EXPLOIT_SCRIPT.length && (
        <span className="animate-pulse bg-green-500 text-black px-1">_</span>
      )}
    </div>
  );
};

export default HackerTyper;
