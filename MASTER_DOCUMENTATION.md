# 🎯 MASTER PROJECT DOCUMENTATION
**macOS Portfolio - Complete Technical Audit**  
**Date:** January 7, 2026  
**Audited Version:** Current production build

---

## 📋 EXECUTIVE SUMMARY

This portfolio is a **pixel-perfect macOS Sequoia simulation** built with React 18, TypeScript, and UnoCSS. It features a fully functional Terminal app with **6 custom-coded cyber security project UIs** (replacing previous static images), mobile iOS interface, and advanced UI components.

### Key Metrics:
- **Lines of Code:** ~15,000+ (React/TypeScript)
- **Components:** 80+ custom React components
- **Apps:** 20+ simulated macOS applications
- **Projects:** 6 fully interactive cyber security demos
- **Responsive:** Desktop (macOS) + Mobile (iOS)

---

## 🚀 QUICK START

```bash
# Install dependencies
pnpm install

# Development server (localhost:5173 + network access)
pnpm run dev

# Production build
pnpm run build

# Preview production build
pnpm run serve
```

---

## 📁 PROJECT STRUCTURE OVERVIEW

```
Web portolio Mac os/
├── src/
│   ├── components/
│   │   ├── apps/               # macOS apps (Terminal, Safari, Music, etc.)
│   │   │   └── terminal-views/ # 🔥 6 NEW cyber project UIs
│   │   ├── menus/              # Menu bar, Control Center
│   │   ├── widgets/            # Weather, Calendar (iOS-style)
│   │   ├── ios/                # iOS-specific components
│   │   └── mobile/             # Mobile UI components
│   ├── configs/                # App configs, user data, launchpad
│   ├── stores/                 # Zustand state management
│   ├── pages/                  # Boot, Login, Desktop, Mobile
│   ├── styles/                 # Global CSS, terminal styles
│   └── types/                  # TypeScript definitions
├── public/
│   ├── markdown/               # About me, resume content
│   ├── music/                  # Audio files (system sounds)
│   ├── wallpapers/             # Day/night wallpapers
│   └── 3d-gallery/             # Embedded 3D museum
├── Pory/                       # 🎨 Assets folder
│   └── CYBER SECURITY/         # Source images (reference only)
├── audit_part1.md              # Tech stack & build config
├── audit_part2.md              # UI components & desktop
├── audit_part3.md              # Terminal & cyber projects
└── Wehave.md                   # Baseline documentation
```

---

## 🔧 TECH STACK

### Core
- **React 18.3.1** - UI library
- **TypeScript 5.4.5** - Type safety
- **Vite 5.2.10** - Build tool (fast HMR)
- **UnoCSS 0.59.4** - Atomic CSS (Tailwind-like)
- **Zustand 4.5.2** - State management

### Terminal
- **@xterm/xterm 6.0.0** - Full terminal emulator
- **@xterm/addon-fit 0.11.0** - Responsive sizing
- **asciinema-player 3.17.0** - Terminal replay

### Animation & UI
- **Framer Motion 11.1.7** - Advanced animations
- **React RND 10.4.10** - Draggable/resizable windows
- **React Three Fiber 9.6.1** - 3D graphics (Three.js)

---

## 🎨 MAJOR FEATURES

### 1. Desktop Experience
- Draggable/resizable windows with blur effects
- Menu bar with working menus (Apple, File, Edit, etc.)
- Dock with magnification effect
- Spotlight search (Cmd+Space)
- Launchpad with app grid
- Notification Center
- Control Center (desktop + mobile variants)

### 2. Mobile Experience (iOS Simulation)
- Status Bar with Dynamic Island
- Home Screen with app icons
- Swipe-down Control Center (iOS 16 style)
- Swipe-down Notification Center
- Mobile Dock
- Touch-optimized gestures

### 3. Terminal App
- Full xterm.js integration
- Command history (up/down arrows)
- ANSI color support
- Custom command parser
- Portfolio gallery with project cards
- **6 cyber security project UIs (fully coded)**

### 4. Weather Widget 🌤️
- Glassmorphic design
- Ho Chi Minh City data
- Compact + full modes
- Custom SF Symbol-style icons
- **NEW - Not in baseline docs**

---

## 🔥 CYBER SECURITY PROJECTS (The Revolution)

### What Changed:
**BEFORE:** 6 static JPG/PNG images  
**AFTER:** 6 fully interactive React components with live animations

### The 6 Projects:

#### 1. **GoPhishUI.tsx** - Phishing Campaign Manager
- Live email simulation (5 targets)
- Real-time event stream
- Stats dashboard (sent/opened/clicked/submitted)
- Probability-based user actions

#### 2. **VeraCryptUI.tsx** - Disk Encryption Tool
- Wizard interface (3 steps)
- Password strength meter
- Algorithm selector (AES-256, Serpent, Twofish)
- Live PowerShell terminal (right panel)

#### 3. **HashcatUI.tsx** - Password Cracking + Tor
- Dictionary/Brute Force modes
- Progress bar with live cracking
- Hardcoded password database (5 hashes)
- Tor network routing visualization

#### 4. **SplunkUI.tsx** - Log Analysis Dashboard
- 4 KPI cards (events, alerts, logins, data)
- Live log stream (every 3s)
- Color-coded severity badges
- Search & filter sidebar

#### 5. **ScraperUI.tsx** - Web Scraper IDE
- VS Code-style 3-panel layout
- Python syntax highlighting
- File explorer sidebar
- Terminal output panel

#### 6. **IDAProUI.tsx** - Disassembler / Reverse Engineering
- Multi-panel layout (functions, disassembly, hex, pseudocode)
- Assembly code view
- Hex dump with ASCII
- Decompiled C pseudocode
- Floating "String References" window

### Technical Details:
- **Total Lines:** ~1,000+ lines of React code
- **State Management:** useState hooks (local state)
- **Styling:** Tailwind utility classes + inline styles
- **Animations:** CSS transitions + setInterval
- **Data:** Hardcoded (no external APIs)

---

## 🐛 BUG FIXES APPLIED

### Terminal Click-to-Clear Bug ✅ FIXED
**Problem:** Terminal cleared history when clicked  
**Cause:** `innerHTML = ""` and state resets in click/focus handlers  
**Solution:** Removed all clear-on-click logic from XtermShell.tsx  
**Status:** Terminal now only responds to keyboard input

### Replay Command Updated ✅ CHANGED
**Old:** `onNavigate('asciinema')` → Opened video replay  
**New:** Outputs Vietnamese message in green:  
```
Cảm ơn bạn đã xem dự án và rất mong được liên hệ.
```

---

## 📱 RESPONSIVE DESIGN

### Breakpoint: 768px
- **< 768px:** iOS Mobile UI
- **≥ 768px:** macOS Desktop UI

### Mobile Optimizations:
- Touch-optimized button sizes (44px minimum)
- Vertical sliders for brightness/volume
- Fullscreen Control Center (slide from top)
- Hide scrollbars (webkit-scrollbar: none)
- Pointer capture for dragging

---

## 🎭 UI/UX HIGHLIGHTS

### Glassmorphism:
```css
backdrop-filter: blur(64px) saturate(200%);
background: linear-gradient(145deg, rgba(22,28,42,0.84), rgba(16,22,36,0.92));
border: 0.5px solid rgba(255,255,255,0.12);
box-shadow: 0 4px 32px rgba(0,0,0,0.42), inset 0 0.5px 0 rgba(255,255,255,0.16);
```

### UnoCSS Shortcuts:
- `flex-center` → `flex items-center justify-center`
- `hstack` → `flex items-center`
- `vstack` → `flex flex-col items-center`
- `cc-grid` → Control Center tile styling
- `text-c-{color}` → Auto dark-mode text colors

### Font Stack:
```css
--font-system: SF Pro Display, SF Pro Text, -apple-system;
--font-display: SF Pro Display;
--font-rounded: SF Pro Rounded;
--font-mono: SF Mono, Cascadia Code, Consolas;
```

---

## 📊 PERFORMANCE

### Build Optimizations:
- Vite's fast HMR (< 100ms updates)
- Code splitting (dynamic imports)
- Tree shaking (unused code removal)
- Asset optimization (image compression)

### Runtime Optimizations:
- Framer Motion AnimatePresence (smooth mounts/unmounts)
- useClickOutside hook (efficient click detection)
- Z-index management (incremental updates only)
- React.StrictMode (catches bugs early)

---

## 🔮 FUTURE ENHANCEMENTS

### Suggested Improvements:
1. **Real Data Sources:** Connect Splunk to actual logs
2. **localStorage:** Persist terminal history, settings
3. **More Projects:** Metasploit, Wireshark, Burp Suite
4. **Accessibility:** Keyboard nav, screen reader, high contrast
5. **i18n:** Multi-language support (already has Vietnamese!)

---

## 📚 DOCUMENTATION STRUCTURE

This audit is split into 3 parts:

1. **audit_part1.md** - Tech stack, build config, Vite/UnoCSS setup
2. **audit_part2.md** - UI components, desktop, weather widget, control center
3. **audit_part3.md** - Terminal, 6 cyber projects (detailed breakdown)

For deep dives, read the individual audit files. This master doc provides the overview.

---

## 🎓 EDUCATIONAL VALUE

This portfolio demonstrates:
- ✅ Advanced React patterns (hooks, context, state management)
- ✅ TypeScript best practices (strong typing, interfaces)
- ✅ Responsive design (desktop + mobile)
- ✅ Animation mastery (Framer Motion, CSS transitions)
- ✅ Terminal emulation (xterm.js integration)
- ✅ Cyber security knowledge (6 tool simulations)
- ✅ UI/UX design (glassmorphism, SF symbols, color theory)
- ✅ Performance optimization (code splitting, lazy loading)

---

## 📞 DEVELOPER CONTACT

**Name:** [User's Name - see configs/user.ts]  
**Location:** Ho Chi Minh City, Vietnam  
**Portfolio:** This website!  
**Terminal Command:** Type `contact` in the Terminal app

---

## ⚖️ LICENSE

See `LICENSE.md` in project root.

---

**Last Updated:** January 7, 2026  
**Documentation Version:** 1.0  
**Project Status:** ✅ Production Ready
