import React, { useState, useEffect } from "react";

interface VeraCryptUIProps {
  onBack: () => void;
}

const VeraCryptUI: React.FC<VeraCryptUIProps> = ({ onBack }) => {
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [encryptedFiles, setEncryptedFiles] = useState<string[]>([]);
  
  const files = [
    "C:\\Users\\Admin\\Documents\\financial_data.xlsx",
    "C:\\Users\\Admin\\Documents\\passwords.txt",
    "C:\\Users\\Admin\\Documents\\confidential_report.pdf",
    "C:\\Users\\Admin\\Documents\\client_database.db",
    "C:\\Users\\Admin\\Documents\\private_keys.pem",
  ];

  useEffect(() => {
    if (isEncrypting && encryptedFiles.length < files.length) {
      const timer = setTimeout(() => {
        setEncryptedFiles(prev => [...prev, files[prev.length]]);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isEncrypting, encryptedFiles]);

  const handleStartEncryption = () => {
    setIsEncrypting(true);
    setEncryptedFiles([]);
  };

  return (
    <div className="h-full w-full bg-[#0d1117] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-purple-800">
        <div className="text-purple-400 font-mono text-sm font-bold truncate">
          VERACRYPT - PCI-DSS DATA ENCRYPTION
        </div>
        <button
          onClick={onBack}
          className="bg-purple-600 hover:bg-purple-700 text-white font-mono text-xs px-4 py-1 rounded border border-purple-400 transition-colors"
        >
          ← EXIT
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-4 bg-black">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* VeraCrypt Header */}
          <div className="bg-gradient-to-r from-purple-900 to-blue-900 border-2 border-purple-600 rounded-lg p-4 md:p-6 shadow-lg">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-700 rounded-lg flex items-center justify-center text-2xl md:text-3xl">
                🔐
              </div>
              <div>
                <div className="text-purple-300 text-lg md:text-2xl font-bold">VeraCrypt Volume Creator</div>
                <div className="text-gray-400 text-xs md:text-sm">AES-256 Encryption | PCI-DSS Compliant</div>
              </div>
            </div>
          </div>

          {/* Launch Button */}
          {!isEncrypting && encryptedFiles.length === 0 && (
            <div className="flex justify-center my-8">
              <button
                onClick={handleStartEncryption}
                className="w-full md:w-auto bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-sm md:text-base px-4 py-2 rounded-lg border-2 border-purple-400 transition-all transform hover:scale-105 shadow-lg"
              >
                [ ENCRYPT DRIVE ]
              </button>
            </div>
          )}

          {/* Wizard Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
            <div className={`border-2 rounded-lg p-3 md:p-4 ${isEncrypting ? 'border-green-600 bg-green-900/20' : 'border-gray-700 bg-gray-900'}`}>
              <div className="text-center">
                <div className={`text-xl md:text-2xl mb-2 ${isEncrypting ? 'text-green-400' : 'text-gray-500'}`}>✓</div>
                <div className={`font-bold text-sm md:text-base ${isEncrypting ? 'text-green-400' : 'text-gray-400'}`}>Volume Created</div>
              </div>
            </div>
            <div className={`border-2 rounded-lg p-3 md:p-4 ${isEncrypting ? 'border-yellow-600 bg-yellow-900/20' : 'border-gray-700 bg-gray-900'}`}>
              <div className="text-center">
                <div className={`text-xl md:text-2xl mb-2 ${isEncrypting ? 'text-yellow-400 animate-spin' : 'text-gray-500'}`}>⚙</div>
                <div className={`font-bold text-sm md:text-base ${isEncrypting ? 'text-yellow-400' : 'text-gray-400'}`}>Encrypting Files</div>
              </div>
            </div>
            <div className={`border-2 rounded-lg p-3 md:p-4 ${encryptedFiles.length === files.length ? 'border-blue-600 bg-blue-900/20' : 'border-gray-700 bg-gray-900'}`}>
              <div className="text-center">
                <div className={`text-xl md:text-2xl mb-2 ${encryptedFiles.length === files.length ? 'text-blue-400' : 'text-gray-500'}`}>🔒</div>
                <div className={`font-bold text-sm md:text-base ${encryptedFiles.length === files.length ? 'text-blue-400' : 'text-gray-400'}`}>Mounted</div>
              </div>
            </div>
          </div>

          {/* Volume Info */}
          <div className="bg-gray-900 border border-purple-700 rounded-lg p-3 md:p-4">
            <div className="text-purple-300 font-bold mb-3 text-sm md:text-base">Volume Information</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 text-xs md:text-sm">
              <div>
                <div className="text-gray-400">Volume Type:</div>
                <div className="text-white font-mono truncate">Standard VeraCrypt Volume</div>
              </div>
              <div>
                <div className="text-gray-400">Size:</div>
                <div className="text-white font-mono">2.5 GB</div>
              </div>
              <div>
                <div className="text-gray-400">Encryption Algorithm:</div>
                <div className="text-green-400 font-mono">AES-256</div>
              </div>
              <div>
                <div className="text-gray-400">Hash Algorithm:</div>
                <div className="text-green-400 font-mono">SHA-512</div>
              </div>
              <div>
                <div className="text-gray-400">PCI-DSS Compliance:</div>
                <div className="text-green-400 font-mono">✓ Requirement 3.4</div>
              </div>
              <div>
                <div className="text-gray-400">Mount Point:</div>
                <div className="text-white font-mono">E:\</div>
              </div>
            </div>
          </div>

          {/* PowerShell Output */}
          <div className="bg-[#012456] border-2 border-blue-600 rounded-lg p-3 md:p-4 font-mono text-xs md:text-sm overflow-x-auto">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-blue-800">
              <div className="text-blue-400 text-lg">⊞</div>
              <div className="text-white font-bold">Windows PowerShell</div>
            </div>
            <div className="space-y-1 text-white">
              <div className="text-blue-400 break-all">PS C:\Program Files\VeraCrypt&gt; <span className="text-white">.\VeraCrypt.exe /create /size:2500000 /encryption:AES /hash:SHA-512</span></div>
              <div className="text-green-400">[INFO] Creating new volume: E:\SecureData.hc</div>
              <div className="text-green-400">[INFO] Generating random keyfile...</div>
              <div className="text-green-400">[INFO] Formatting volume with AES-256...</div>
              <div className="text-yellow-300">[WAIT] Please do not interrupt this process...</div>
              <div className="mt-2 text-white">---</div>
              {isEncrypting && (
                <>
                  <div className="text-cyan-400 mt-2">[PROCESS] Encrypting files to volume...</div>
                  {encryptedFiles.map((file, idx) => (
                    <div key={idx} className="text-green-400 animate-pulse break-all">
                      ✓ Encrypted: {file}
                    </div>
                  ))}
                  {encryptedFiles.length < files.length && (
                    <div className="text-yellow-300 animate-pulse break-all">
                      ⚡ Encrypting: {files[encryptedFiles.length]}
                    </div>
                  )}
                </>
              )}
              {encryptedFiles.length === files.length && (
                <>
                  <div className="text-green-400 font-bold mt-2 animate-pulse">
                    [SUCCESS] All files encrypted successfully!
                  </div>
                  <div className="text-green-400">[INFO] Volume mounted at E:\</div>
                  <div className="text-cyan-400">[INFO] PCI-DSS compliance verified</div>
                </>
              )}
            </div>
          </div>

          {/* Security Details */}
          <div className="bg-gray-900 border border-green-700 rounded-lg p-3 md:p-4">
            <div className="text-green-300 font-bold mb-3 text-sm md:text-base">🛡️ Security Features</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 text-xs md:text-sm text-gray-300">
              <div>✓ 256-bit AES encryption</div>
              <div>✓ Hidden volume support</div>
              <div>✓ Plausible deniability</div>
              <div>✓ Hardware acceleration</div>
              <div>✓ Keyfile authentication</div>
              <div>✓ Auto-dismount on inactivity</div>
            </div>
          </div>

          {/* Progress Stats */}
          {isEncrypting && (
            <div className="bg-gray-900 border border-yellow-600 rounded-lg p-3 md:p-4">
              <div className="text-yellow-300 font-bold mb-2 text-sm md:text-base">Encryption Progress</div>
              <div className="w-full bg-gray-800 rounded-full h-3 md:h-4 overflow-hidden border border-purple-600">
                <div
                  className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
                  style={{ width: `${(encryptedFiles.length / files.length) * 100}%` }}
                />
              </div>
              <div className="text-gray-400 text-xs mt-2">
                {encryptedFiles.length} / {files.length} files encrypted
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VeraCryptUI;
