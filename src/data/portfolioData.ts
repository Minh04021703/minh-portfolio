/**
 * Portfolio Data Structure
 * Author: Nguyễn Anh Minh
 * Organization: minh0402.id.vn
 * 
 * This file contains all portfolio project data organized by category:
 * - Design Projects: Graphic design, motion graphics, and visual branding
 * - Mockup Projects: 3D packaging design and product visualization
 * - Cyber Security Projects: Security tools, network analysis, and ethical hacking
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  imagePath: string;
  category: 'design' | 'mockup' | 'cybersecurity';
  tags?: string[];
  date?: string;
  featured?: boolean;
}

// ==================== DESIGN PROJECTS ====================
// Graphic Design, Motion Graphics, eSports Branding, AI-Generated Media

export const designProjects: Project[] = [
  {
    id: 'design-001',
    title: 'Event Backdrop Design - 2025 Edition',
    description: 'Large-scale event backdrop featuring contemporary geometric patterns and vibrant gradient compositions. Designed for corporate conferences and public ceremonies with emphasis on visual impact and brand presence. The design incorporates modern typography and strategic color blocking to create memorable spatial experiences.',
    imagePath: '/images/design/backdrop-2025.png',
    category: 'design',
    tags: ['Event Design', 'Branding', 'Large Format', 'Corporate'],
    featured: true
  },
  {
    id: 'design-002',
    title: 'Event Backdrop Design - 2026 Edition',
    description: 'Evolution of the annual backdrop series with refined visual language and enhanced atmospheric qualities. Features sophisticated layering techniques, ambient lighting considerations, and improved scalability across various event venues. Represents progression in design maturity and technical execution.',
    imagePath: '/images/design/backdrop-2026.png',
    category: 'design',
    tags: ['Event Design', 'Exhibition Graphics', 'Visual Identity']
  },
  {
    id: 'design-003',
    title: 'Cybercrime Awareness Campaign Poster',
    description: 'Public service announcement poster addressing digital security threats and online safety education. Employs striking visual metaphors, bold typography, and cautionary color schemes to effectively communicate cybercrime risks. Designed for government agencies and educational institutions to promote cyber hygiene awareness.',
    imagePath: '/images/design/cybercrime.png',
    category: 'design',
    tags: ['Public Service', 'Information Design', 'Cybersecurity', 'Education']
  },
  {
    id: 'design-004',
    title: 'Anti-Narcotics Campaign: DOPE Initiative',
    description: 'Hard-hitting anti-drug campaign poster combining impactful imagery with persuasive messaging to deter substance abuse among youth demographics. Features bold typographic treatment and emotionally resonant visuals that challenge perceptions and encourage healthy lifestyle choices through compelling design communication.',
    imagePath: '/images/design/dope-anti-drug-campaign.png',
    category: 'design',
    tags: ['Social Campaign', 'Public Health', 'Youth Outreach', 'Advocacy']
  },
  {
    id: 'design-005',
    title: 'Mindfulness Photography Series',
    description: 'Contemplative photography project capturing moments of serenity and everyday beauty. The series "Enjoy Every Little Moment" explores themes of mindfulness, gratitude, and present-moment awareness through carefully composed imagery. Demonstrates proficiency in photographic storytelling and emotional narrative construction.',
    imagePath: '/images/design/enjoy-every-little-moment.jpg',
    category: 'design',
    tags: ['Photography', 'Mindfulness', 'Visual Storytelling', 'Art Direction']
  },
  {
    id: 'design-006',
    title: 'Pixel Art Character Design',
    description: 'Retro-inspired pixel art character illustration showcasing technical precision in limited-resolution artwork. Combines nostalgic 8-bit aesthetics with contemporary design sensibilities, demonstrating mastery of pixel-level craftsmanship, color theory within palette constraints, and character personality expression through minimalist visual language.',
    imagePath: '/images/design/pixel-character.png',
    category: 'design',
    tags: ['Pixel Art', 'Character Design', 'Retro Gaming', 'Illustration']
  }
];

// ==================== MOCKUP PROJECTS ====================
// 3D Packaging Design, Product Visualization, OpenVGal Integration

export const mockupProjects: Project[] = [
  {
    id: 'mockup-001',
    title: 'Law Enforcement Insignia Design',
    description: 'Official heraldic emblem and armorial bearings for law enforcement agency, incorporating traditional symbolic elements with contemporary design execution. Features meticulous attention to heraldic conventions, color symbolism, and institutional authority representation. Designed for official uniforms, badges, and ceremonial applications.',
    imagePath: '/images/mockup/police-armorial.png',
    category: 'mockup',
    tags: ['Heraldry', 'Law Enforcement', 'Identity Design', 'Official Branding'],
    featured: true
  },
  {
    id: 'mockup-002',
    title: 'Department Building Signage System',
    description: 'Comprehensive wayfinding and exterior signage design for law enforcement headquarters. Features high-visibility typography, institutional color schemes, and weather-resistant material specifications. The system balances professional authority with public accessibility, ensuring clear navigation while reinforcing departmental identity.',
    imagePath: '/images/mockup/police-building-signage.png',
    category: 'mockup',
    tags: ['Wayfinding', 'Environmental Graphics', 'Institutional Design', 'Signage']
  },
  {
    id: 'mockup-003',
    title: 'Official Uniform Apparel Design',
    description: 'Professional law enforcement uniform system including duty shirts, tactical vests, and ceremonial attire. Design emphasizes functional durability, professional presentation, and clear rank identification. Incorporates modern fabric technology with traditional uniform aesthetics to project authority and approachability.',
    imagePath: '/images/mockup/police-uniform-clothes.png',
    category: 'mockup',
    tags: ['Uniform Design', 'Apparel', 'Law Enforcement', 'Professional Attire']
  },
  {
    id: 'mockup-004',
    title: 'Cocoon Skincare Product Packaging',
    description: 'Premium skincare packaging design for Cocoon cleanser line, featuring clean minimalist aesthetic with botanical accent photography. The design emphasizes natural ingredients, Vietnamese heritage, and spa-quality formulations through sophisticated color palettes and refined typography that appeals to conscious beauty consumers.',
    imagePath: '/images/mockup/cocoon-cleanser.jpg',
    category: 'mockup',
    tags: ['Beauty Packaging', 'Skincare', 'Vietnamese Brand', 'Product Design']
  },
  {
    id: 'mockup-005',
    title: 'Corporate Envelope & Stationery System',
    description: 'Professional corporate correspondence system featuring branded envelopes with window die-cuts and coordinated stationery suite. Design maintains formal business aesthetics while ensuring mail processing efficiency. Includes specifications for various sizes from standard business to large document envelopes.',
    imagePath: '/images/mockup/corporate-envelope.png',
    category: 'mockup',
    tags: ['Stationery Design', 'Corporate Identity', 'Print Design', 'Business Collateral']
  },
  {
    id: 'mockup-006',
    title: 'Premium Leather Notebook Design',
    description: 'Luxury leather-bound notebook mockup showcasing artisan craftsmanship and premium materials. Features embossed branding, hand-stitched binding, and aged leather textures that communicate sophistication and durability. Designed for executive gifting and professional journaling applications with timeless aesthetic appeal.',
    imagePath: '/images/mockup/leather-notebook.png',
    category: 'mockup',
    tags: ['Leather Goods', 'Luxury Stationery', 'Product Mockup', 'Executive Gifts']
  }
];

// ==================== CYBER SECURITY PROJECTS ====================
// Ethical Hacking, Network Security, Penetration Testing Tools

export const cyberSecurityProjects: Project[] = [
  {
    id: 'cyber-001',
    title: 'Social Engineering Attack Simulation - GoPhish',
    description: 'Enterprise phishing simulation using GoPhish framework for authorized security training. Features custom email templates, landing page cloning, and comprehensive user interaction tracking.',
    imagePath: '/images/terminal/phishing.png',
    category: 'cybersecurity',
    tags: ['GoPhish', 'Social Engineering', 'Security Training', 'Phishing Simulation'],
    featured: true
  },
  {
    id: 'cyber-002',
    title: 'Data Encryption & PCI-DSS Compliance Implementation',
    description: 'Multi-layered protection system with VeraCrypt AES-256 encryption and OpenSSL PKI for PCI-DSS compliance. PowerShell scripts automate RSA key pair generation (4096-bit) for secure payment data handling.',
    imagePath: '/images/terminal/data-encryption.png',
    category: 'cybersecurity',
    tags: ['VeraCrypt', 'OpenSSL', 'PCI-DSS', 'Cryptography', 'PowerShell']
  },
  {
    id: 'cyber-003',
    title: 'Password Cracking & Anonymous Routing Infrastructure',
    description: 'Offensive security toolkit combining Hashcat GPU-accelerated password recovery (1.2B hashes/sec) with Tor network anonymization. Demonstrates dictionary attacks, brute-force methods, and OPSEC configurations for penetration testing.',
    imagePath: '/images/terminal/keylogging-password-cracking.png',
    category: 'cybersecurity',
    tags: ['Hashcat', 'Password Cracking', 'Tor Network', 'Anonymity', 'OPSEC']
  },
  {
    id: 'cyber-004',
    title: 'Post-Exploitation SIEM Analysis - Splunk Enterprise',
    description: 'Enterprise SIEM dashboard for real-time security event monitoring including failed logins, suspicious process execution, and access violations. Demonstrates SOC analyst capabilities with event correlation and incident response workflows.',
    imagePath: '/images/terminal/log-analysis.png',
    category: 'cybersecurity',
    tags: ['Splunk', 'SIEM', 'Log Analysis', 'Incident Response', 'SOC']
  },
  {
    id: 'cyber-005',
    title: 'Reconnaissance & Web Scraping Automation',
    description: 'Python Selenium-based reconnaissance framework for automated employee data collection during penetration testing. Navigates corporate directories, extracts information via XPath, and exports structured JSON datasets for OSINT analysis.',
    imagePath: '/images/terminal/website-scraping.png',
    category: 'cybersecurity',
    tags: ['Python', 'Selenium', 'OSINT', 'Web Scraping', 'Reconnaissance']
  },
  {
    id: 'cyber-006',
    title: 'Malware Reverse Engineering - IDA Pro Analysis',
    description: 'Advanced malware analysis using IDA Pro disassembler for binary deconstruction. Includes assembly-level analysis, decryption routine identification, API hooking detection, and network behavior analysis for threat intelligence extraction.',
    imagePath: '/images/terminal/reverse-engineering.png',
    category: 'cybersecurity',
    tags: ['IDA Pro', 'Reverse Engineering', 'Malware Analysis', 'Assembly', 'Threat Intelligence']
  }
];

// ==================== EXPORTS ====================

export const allProjects: Project[] = [
  ...designProjects,
  ...mockupProjects,
  ...cyberSecurityProjects
];

export const getFeaturedProjects = (): Project[] => {
  return allProjects.filter(project => project.featured === true);
};

export const getProjectsByCategory = (category: Project['category']): Project[] => {
  return allProjects.filter(project => project.category === category);
};

export const getProjectById = (id: string): Project | undefined => {
  return allProjects.find(project => project.id === id);
};
