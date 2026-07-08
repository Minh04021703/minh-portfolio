import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";

interface MailMessage {
  id: string;
  from: string;
  fromEmail: string;
  subject: string;
  preview: string;
  body: string;
  time: string;
  unread?: boolean;
  starred?: boolean;
  avatar: string;
}

const MESSAGES: MailMessage[] = [
  {
    id: "1",
    from: "Nguyễn Anh Minh",
    fromEmail: "anhminh200437@gmail.com",
    subject: "Welcome to my OS Portfolio!",
    preview: "Welcome! This macOS-inspired portfolio showcases my work in Design, 3D Mockups, and Cyber Security.",
    body: `Dear Visitor,

Welcome to my interactive macOS portfolio! I'm thrilled to have you here.

This macOS Tahoe interface was built as a creative project for Dr. Aksu Emirhan's class, combining my passion for design and web development. It simulates a fully functional operating system right in your browser.

**What to explore:**

🎨 **Design Portfolio** - Browse my graphic design and motion graphics work, including eSports branding, anti-drug campaigns, and AI-generated media projects.

📦 **Mockup Gallery** - Experience my 3D packaging designs in an interactive gallery (desktop) or photo grid (mobile).

💻 **Terminal** - Dive into my cyber security projects, including network analysis, data encryption, web scraping, and reverse engineering demonstrations.

📧 **Send me a message** - Click the "Compose" button (✏️) in the toolbar above to send me a real email directly to my inbox! I'd love to hear your thoughts or discuss potential collaborations.

Feel free to explore the apps, customize the appearance in System Settings, and interact with the interface. Every detail has been crafted to provide an immersive experience.

Thank you for visiting!

Best regards,
Nguyễn Anh Minh
Multidisciplinary Student | Designer | Producer | Cyber Security`,
    time: "Just now",
    unread: true,
    starred: true,
    avatar: "M",
  },
];

const FOLDERS = ["Inbox", "Sent", "Drafts", "Starred", "Trash"];

// EmailJS Configuration - Replace these with your actual keys
const EMAILJS_SERVICE_ID = "service_nhhbbgo";
const EMAILJS_TEMPLATE_ID = "template_0hhwpus";
const EMAILJS_PUBLIC_KEY = "EORX2N3G_t1N0D14A";

export default function Mail() {
  const [selected, setSelected] = useState<string>(MESSAGES[0].id);
  const [activeFolder, setActiveFolder] = useState("Inbox");
  const [search, setSearch] = useState("");
  const [composing, setComposing] = useState(false);
  const [sending, setSending] = useState(false);

  const filtered = search.trim()
    ? MESSAGES.filter(
        (m) =>
          m.subject.toLowerCase().includes(search.toLowerCase()) ||
          m.from.toLowerCase().includes(search.toLowerCase()) ||
          m.preview.toLowerCase().includes(search.toLowerCase())
      )
    : MESSAGES;

  const activeMsg = MESSAGES.find((m) => m.id === selected);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    // Capture form reference BEFORE async operation
    const formElement = e.currentTarget;

    const formData = new FormData(formElement);
    const templateParams = {
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    emailjs
      .send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      )
      .then((response: { status: number; text: string }) => {
        console.log("SUCCESS!", response.status, response.text);
        alert("✅ Message sent successfully! I'll get back to you soon.");
        setComposing(false);
        formElement.reset();
      })
      .catch((error: { text?: string; message?: string }) => {
        console.error("EmailJS Full Error:", error);
        alert("❌ Failed to send: " + (error.text || error.message || "Check console"));
      })
      .finally(() => {
        setSending(false);
      });
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100%",
        
        background: "#f5f5f7",
        borderRadius: "0 0 14px 14px",
        overflow: "hidden",
        color: "#1c1c1e",
      }}
    >
      {/* Sidebar - Hidden on mobile */}
      <div
        className="hidden md:flex md:flex-col"
        style={{
          width: "200px",
          flexShrink: 0,
          borderRight: "1px solid rgba(0,0,0,0.1)",
          background: "rgba(255,255,255,0.6)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: "16px 12px",
        }}
      >
        <div
          style={{
            fontSize: "22px",
            fontWeight: 700,
            marginBottom: "24px",
            paddingLeft: "8px",
          }}
        >
          Mail
        </div>

        {/* Folders */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {FOLDERS.map((folder) => (
            <button
              key={folder}
              onClick={() => setActiveFolder(folder)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                background:
                  activeFolder === folder
                    ? "rgba(0,122,255,0.15)"
                    : "transparent",
                border: "none",
                cursor: "pointer",
                color:
                  activeFolder === folder
                    ? "#007AFF"
                    : "rgba(0,0,0,0.7)",
                fontSize: "13px",
                fontWeight: activeFolder === folder ? 600 : 500,
                borderRadius: "6px",
                textAlign: "left",
                transition: "background 0.15s ease",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span
                  className={
                    folder === "Inbox"
                      ? "i-ph:tray"
                      : folder === "Sent"
                      ? "i-ph:paper-plane-tilt"
                      : folder === "Drafts"
                      ? "i-ph:note-pencil"
                      : folder === "Starred"
                      ? "i-ph:star"
                      : "i-ph:trash"
                  }
                  style={{ width: "16px", height: "16px" }}
                />
                {folder}
              </span>
              {folder === "Inbox" && (
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#007AFF",
                  }}
                >
                  {MESSAGES.filter((m) => m.unread).length}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Message List - Hidden on mobile */}
      <div
        className="hidden md:flex md:flex-col"
        style={{
          width: "320px",
          flexShrink: 0,
          borderRight: "1px solid rgba(0,0,0,0.1)",
          background: "rgba(255,255,255,0.4)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        {/* Search */}
        <div style={{ padding: "12px", borderBottom: "1px solid rgba(0,0,0,0.08)" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "rgba(0,0,0,0.06)",
              borderRadius: "8px",
              padding: "6px 10px",
              gap: "6px",
            }}
          >
            <span
              className="i-ph:magnifying-glass"
              style={{ width: "14px", height: "14px", color: "rgba(0,0,0,0.4)" }}
            />
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                border: "none",
                outline: "none",
                background: "transparent",
                fontSize: "13px",
                color: "#1c1c1e",
                flex: 1,
              }}
            />
          </div>
        </div>

        {/* Toolbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 12px",
            gap: "8px",
            borderBottom: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <button
            onClick={() => setComposing(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              background: "#007AFF",
              border: "none",
              borderRadius: "6px",
              color: "white",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,122,255,0.3)",
            }}
          >
            <span className="i-ph:pencil-simple" style={{ width: "14px", height: "14px" }} />
            Compose
          </button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto" }}>
          {filtered.map((msg) => (
            <motion.div
              key={msg.id}
              onClick={() => setSelected(msg.id)}
              style={{
                padding: "12px 16px",
                borderBottom: "1px solid rgba(0,0,0,0.06)",
                cursor: "pointer",
                background:
                  selected === msg.id
                    ? "rgba(0,122,255,0.1)"
                    : msg.unread
                    ? "rgba(255,255,255,0.5)"
                    : "transparent",
                transition: "background 0.15s ease",
              }}
              whileHover={{
                background:
                  selected === msg.id
                    ? "rgba(0,122,255,0.1)"
                    : "rgba(0,0,0,0.03)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "4px",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: msg.unread ? 700 : 600,
                    color: "#1c1c1e",
                  }}
                >
                  {msg.from}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "rgba(0,0,0,0.4)",
                  }}
                >
                  {msg.time}
                </div>
              </div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: msg.unread ? 600 : 500,
                  color: msg.unread ? "#1c1c1e" : "rgba(0,0,0,0.6)",
                  marginBottom: "4px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {msg.subject}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "rgba(0,0,0,0.5)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {msg.preview}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Message Detail */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "white" }}>
        {activeMsg ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMsg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Header */}
              <div
                style={{
                  padding: "20px 24px",
                  borderBottom: "1px solid rgba(0,0,0,0.1)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "white",
                    }}
                  >
                    {activeMsg.avatar}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "15px", fontWeight: 600, color: "#1c1c1e" }}>
                      {activeMsg.from}
                    </div>
                    <div style={{ fontSize: "13px", color: "rgba(0,0,0,0.5)" }}>
                      {activeMsg.fromEmail}
                    </div>
                  </div>
                  <div style={{ fontSize: "13px", color: "rgba(0,0,0,0.5)" }}>
                    {activeMsg.time}
                  </div>
                </div>
                <div style={{ fontSize: "20px", fontWeight: 700, color: "#1c1c1e" }}>
                  {activeMsg.subject}
                </div>
              </div>

              {/* Body */}
              <div
                style={{
                  flex: 1,
                  padding: "24px",
                  overflowY: "auto",
                  fontSize: "14px",
                  lineHeight: "1.6",
                  color: "#1c1c1e",
                  whiteSpace: "pre-wrap",
                }}
              >
                {activeMsg.body}
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(0,0,0,0.3)",
              fontSize: "14px",
            }}
          >
            Select a message
          </div>
        )}
      </div>

      {/* Compose Modal */}
      <AnimatePresence>
        {composing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 p-2 sm:p-4"
            style={{
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
            onClick={() => setComposing(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-full bg-white flex flex-col rounded-lg shadow-2xl overflow-hidden"
            >
              {/* Compose Header */}
              <div className="shrink-0 flex justify-between items-center p-3 sm:p-4 border-b">
                <div style={{ fontSize: "15px", fontWeight: 600 }}>New Message</div>
                <button
                  onClick={() => setComposing(false)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "4px",
                    display: "flex",
                    alignItems: "center",
                    color: "rgba(0,0,0,0.5)",
                  }}
                >
                  <span className="i-ph:x" style={{ width: "20px", height: "20px" }} />
                </button>
              </div>

              {/* Compose Form */}
              <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
                <div className="flex-1 overflow-y-auto p-3 sm:p-4 flex flex-col gap-3 sm:gap-4">
                  {/* To Field */}
                  <div>
                    <div className="text-xs font-semibold text-gray-600 mb-1.5">
                      To
                    </div>
                    <input
                      type="text"
                      name="to"
                      placeholder="anhminh200437@gmail.com"
                      defaultValue="anhminh200437@gmail.com"
                      readOnly
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md outline-none bg-gray-50 cursor-not-allowed"
                    />
                  </div>

                  {/* Your Email Field */}
                  <div>
                    <div className="text-xs font-semibold text-gray-600 mb-1.5">
                      Your Email
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder="visitor@example.com"
                      required
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Subject Field */}
                  <div>
                    <div className="text-xs font-semibold text-gray-600 mb-1.5">
                      Subject
                    </div>
                    <input
                      type="text"
                      name="subject"
                      placeholder="Enter subject"
                      required
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  {/* Message Field */}
                  <div className="flex flex-col">
                    <div className="text-xs font-semibold text-gray-600 mb-1.5">
                      Message
                    </div>
                    <textarea
                      name="message"
                      placeholder="Type your message here..."
                      required
                      rows={4}
                      className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md outline-none focus:border-blue-500 transition-colors resize-vertical"
                    />
                  </div>
                </div>

                {/* Compose Footer */}
                <div className="shrink-0 flex justify-end gap-2 p-3 sm:p-4 border-t bg-gray-50">
                  <button
                    type="button"
                    onClick={() => setComposing(false)}
                    disabled={sending}
                    className="px-4 py-2 text-sm font-semibold border border-gray-300 rounded-md bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={sending}
                    className="px-4 py-2 text-sm font-semibold border-none rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed shadow-md"
                  >
                    {sending ? "Sending..." : "Send"}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Compose FAB */}
      <button
        onClick={() => setComposing(true)}
        className="md:hidden fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
        </svg>
      </button>
    </div>
  );
}
