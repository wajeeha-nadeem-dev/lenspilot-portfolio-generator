import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import Hero3D from '../utils/threejs/Hero3D.jsx';
import Particles from '../utils/threejs/Particles.jsx';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

// Font Awesome Icons (CDN se aa rahe hain)

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// ===== THEME CONFIGURATIONS (8 THEMES) =====
const themeConfigs = {
  // Dark Themes
  'dark-modern': {
    bg: '#070b16',
    surface: '#0f1830',
    text: '#ffffff',
    muted: '#8b93ab',
    accent: '#3b82f6',
    border: 'rgba(255,255,255,0.08)',
    cardBg: 'rgba(255,255,255,0.03)',
    gradient: 'from-blue-400 via-purple-400 to-pink-400',
    isDark: true,
  },
  'dark-luxury': {
    bg: '#0a0a0f',
    surface: '#161012',
    text: '#ffffff',
    muted: '#a89880',
    accent: '#f59e0b',
    border: 'rgba(245,158,11,0.1)',
    cardBg: 'rgba(245,158,11,0.05)',
    gradient: 'from-amber-300 via-white to-amber-400',
    isDark: true,
  },
  'dark-neon': {
    bg: '#0a0015',
    surface: '#15002a',
    text: '#ffffff',
    muted: '#a878b0',
    accent: '#ec4899',
    border: 'rgba(236,72,153,0.1)',
    cardBg: 'rgba(236,72,153,0.05)',
    gradient: 'from-pink-400 via-purple-400 to-blue-400',
    isDark: true,
  },
  'dark-forest': {
    bg: '#040f0a',
    surface: '#0a1a12',
    text: '#ffffff',
    muted: '#709080',
    accent: '#10b981',
    border: 'rgba(16,185,129,0.1)',
    cardBg: 'rgba(16,185,129,0.05)',
    gradient: 'from-emerald-400 via-teal-400 to-cyan-400',
    isDark: true,
  },
  // Light Themes
  'light-minimal': {
    bg: '#f0f4ff',
    surface: '#ffffff',
    text: '#1a1a2e',
    muted: '#6a6a8a',
    accent: '#3b82f6',
    border: 'rgba(0,0,0,0.06)',
    cardBg: 'rgba(0,0,0,0.02)',
    gradient: 'from-blue-500 via-purple-500 to-pink-500',
    isDark: false,
  },
  'light-warm': {
    bg: '#fef9f0',
    surface: '#ffffff',
    text: '#1a1208',
    muted: '#8a7a6a',
    accent: '#d97706',
    border: 'rgba(217,119,6,0.1)',
    cardBg: 'rgba(217,119,6,0.04)',
    gradient: 'from-amber-500 via-orange-400 to-yellow-400',
    isDark: false,
  },
  'light-rose': {
    bg: '#fdf2f8',
    surface: '#ffffff',
    text: '#1a0a12',
    muted: '#8a6a7a',
    accent: '#ec4899',
    border: 'rgba(236,72,153,0.1)',
    cardBg: 'rgba(236,72,153,0.04)',
    gradient: 'from-pink-500 via-rose-400 to-purple-400',
    isDark: false,
  },
  'light-sky': {
    bg: '#f0faff',
    surface: '#ffffff',
    text: '#0a1a1a',
    muted: '#6a8a8a',
    accent: '#06b6d4',
    border: 'rgba(6,182,212,0.1)',
    cardBg: 'rgba(6,182,212,0.04)',
    gradient: 'from-cyan-500 via-blue-400 to-teal-400',
    isDark: false,
  },
  // New Premium Themes
  'purple-aura': {
    bg: '#0a0015',
    surface: '#1a0a2e',
    text: '#ffffff',
    muted: '#a878b0',
    accent: '#a855f7',
    border: 'rgba(168,85,247,0.15)',
    cardBg: 'rgba(168,85,247,0.05)',
    gradient: 'from-purple-400 via-pink-400 to-blue-400',
    isDark: true,
  },
  'royal-gold': {
    bg: '#0a0a0f',
    surface: '#161012',
    text: '#ffffff',
    muted: '#a89880',
    accent: '#f59e0b',
    border: 'rgba(245,158,11,0.1)',
    cardBg: 'rgba(245,158,11,0.05)',
    gradient: 'from-amber-300 via-white to-amber-400',
    isDark: true,
  },
  'ocean-deep': {
    bg: '#00101a',
    surface: '#0a1a2e',
    text: '#ffffff',
    muted: '#7090a8',
    accent: '#0ea5e9',
    border: 'rgba(14,165,233,0.1)',
    cardBg: 'rgba(14,165,233,0.05)',
    gradient: 'from-blue-400 via-cyan-400 to-teal-400',
    isDark: true,
  },
  'emerald-velvet': {
    bg: '#001008',
    surface: '#0a1a10',
    text: '#ffffff',
    muted: '#709080',
    accent: '#10b981',
    border: 'rgba(16,185,129,0.1)',
    cardBg: 'rgba(16,185,129,0.05)',
    gradient: 'from-emerald-400 via-teal-400 to-cyan-400',
    isDark: true,
  },
  'pearl-white': {
    bg: '#f8f4ff',
    surface: '#ffffff',
    text: '#1a0a2e',
    muted: '#8a7a9a',
    accent: '#8b5cf6',
    border: 'rgba(0,0,0,0.06)',
    cardBg: 'rgba(0,0,0,0.02)',
    gradient: 'from-purple-500 via-pink-500 to-blue-500',
    isDark: false,
  },
  'champagne-glow': {
    bg: '#fef9f0',
    surface: '#ffffff',
    text: '#1a1208',
    muted: '#8a7a6a',
    accent: '#d97706',
    border: 'rgba(217,119,6,0.1)',
    cardBg: 'rgba(217,119,6,0.04)',
    gradient: 'from-amber-500 via-orange-400 to-yellow-400',
    isDark: false,
  },
  'blush-rose': {
    bg: '#fdf2f8',
    surface: '#ffffff',
    text: '#1a0a12',
    muted: '#8a6a7a',
    accent: '#ec4899',
    border: 'rgba(236,72,153,0.1)',
    cardBg: 'rgba(236,72,153,0.04)',
    gradient: 'from-pink-500 via-rose-400 to-purple-400',
    isDark: false,
  },
  'misty-sky': {
    bg: '#f0faff',
    surface: '#ffffff',
    text: '#0a1a1a',
    muted: '#6a8a8a',
    accent: '#06b6d4',
    border: 'rgba(6,182,212,0.1)',
    cardBg: 'rgba(6,182,212,0.04)',
    gradient: 'from-cyan-500 via-blue-400 to-teal-400',
    isDark: false,
  }
};

function Portfolio({ data, theme: initialTheme, isSharedView = false }) {
  const [currentTheme, setCurrentTheme] = useState(initialTheme || 'purple-aura');
  const config = themeConfigs[currentTheme] || themeConfigs['purple-aura'];
  const isDark = config.isDark;
  const bg = config.bg;
  const surface = config.surface;
  const text = config.text;
  const textMuted = config.muted;
  const accent = config.accent;
  const border = config.border;
  const gradient = config.gradient;
  const cardBg = config.cardBg;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [shortLink, setShortLink] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const portfolioRef = useRef(null);

  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const navLinks = ['Home', 'About', 'Skills', 'Experience', 'Projects'];
  const whatsappNumber = data.phone || '923461744492';

  const toggleTheme = () => {
    const themes = Object.keys(themeConfigs);
    const currentIndex = themes.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setCurrentTheme(themes[nextIndex]);
  };

  const downloadPDF = async () => {
    const element = portfolioRef.current;
    if (!element) return;
    setPdfLoading(true);
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: bg,
        logging: false,
        width: element.scrollWidth,
        height: element.scrollHeight,
        windowHeight: element.scrollHeight,
        windowWidth: element.scrollWidth,
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      let heightLeft = pdfHeight;
      let position = 0;
      const pageHeight = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;
      while (heightLeft > 0) {
        position = heightLeft - pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pageHeight;
      }
      pdf.save(`${data.name || 'portfolio'}-portfolio.pdf`);
    } catch (error) {
      console.error('PDF Error:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setPdfLoading(false);
    }
  };

  const generateLink = async () => {
    setIsLoading(true);
    try {
      const portfolioData = {
        name: data.name,
        title: data.title,
        about: data.about,
        skills: data.skills,
        projects: data.projects,
        experience: data.experience,
        education: data.education,
        socialLinks: data.socialLinks,
        profileImage: data.profileImage,
        phone: data.phone,
        theme: currentTheme,
      };
      const jsonStr = JSON.stringify(portfolioData);
      const encoded = btoa(encodeURIComponent(jsonStr));
      const linkId = Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
      localStorage.setItem(`portfolio_${linkId}`, encoded);
      const baseUrl = window.location.origin + window.location.pathname;
      const shortUrl = `${baseUrl}?p=${linkId}`;
      setShortLink(shortUrl);
      setShowLinkModal(true);
    } catch (error) {
      console.error('Link Error:', error);
      alert('Error generating link. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(shortLink);
    alert('✅ Link copied to clipboard!');
  };

  return (
    <div className="min-h-screen relative" style={{ background: bg, color: text }}>
      
      {showLinkModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-lg w-full bg-[#0f1830] border border-gray-700 rounded-2xl p-6 md:p-8"
          >
            <h3 className="text-xl font-bold text-white mb-2">🔗 Share Your Portfolio</h3>
            <p className="text-gray-400 text-sm mb-4">Copy this link and share it with anyone!</p>
            <div className="flex items-center gap-3 bg-[#0a1228] border border-gray-700 rounded-xl p-3">
              <input type="text" value={shortLink} readOnly className="flex-1 bg-transparent text-white text-sm outline-none" />
              <button onClick={copyLink} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium">Copy</button>
            </div>
            <button onClick={() => setShowLinkModal(false)} className="mt-4 w-full py-2.5 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition">Close</button>
          </motion.div>
        </div>
      )}

      <Particles />

      {/* WhatsApp Floating Button */}
      <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-2xl group" style={{ background: '#25D366' }}>
        <span className="absolute inset-0 rounded-full animate-ping-slow opacity-75" style={{ background: '#25D366' }} />
        <span className="absolute inset-0 rounded-full animate-ping-slower opacity-50" style={{ background: '#25D366' }} />
        <i className="fab fa-whatsapp text-white text-2xl relative z-10" />
        <span className="absolute right-16 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-lg">Chat on WhatsApp</span>
      </a>

      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50" style={{ background: `${bg}cc`, backdropFilter: 'blur(20px)' }}>
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight" style={{ color: accent }}>{data.name?.charAt(0) || 'N'}.</span>
              <span className="text-lg font-medium text-white/90 tracking-wide">{data.name?.toUpperCase() || 'NIGHAT'}</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium transition-all duration-300 hover:text-white relative group" style={{ color: textMuted }}>
                  {link}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full" style={{ background: accent }} />
                </a>
              ))}
            </nav>
            <div className="hidden md:flex items-center gap-3">
              <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110" style={{ border: `1px solid ${border}`, background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }}>
                {isDark ? <i className="fas fa-sun text-yellow-400 text-sm" /> : <i className="fas fa-moon text-gray-600 text-sm" />}
              </button>
              <a href="#contact" className="px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all duration-300 hover:scale-105" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}dd)` }}>Let's Talk</a>
            </div>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
              <span className="w-6 h-0.5 rounded-full bg-white transition-all duration-300" />
              <span className="w-6 h-0.5 rounded-full bg-white transition-all duration-300" />
              <span className="w-6 h-0.5 rounded-full bg-white transition-all duration-300" />
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="md:hidden p-6 border-t" style={{ background: bg, borderColor: border }}>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium transition-all duration-300 hover:text-white" style={{ color: textMuted }} onClick={() => setMobileMenuOpen(false)}>{link}</a>
              ))}
              <button onClick={() => { toggleTheme(); setMobileMenuOpen(false); }} className="flex items-center gap-3 text-sm font-medium transition-all duration-300" style={{ color: textMuted }}>
                {isDark ? <><i className="fas fa-sun text-yellow-400" /> Light Mode</> : <><i className="fas fa-moon text-gray-600" /> Dark Mode</>}
              </button>
              <a href="#contact" className="px-6 py-2.5 rounded-full text-sm font-medium text-white text-center transition-all duration-300" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}dd)` }} onClick={() => setMobileMenuOpen(false)}>Let's Talk</a>
            </div>
          </motion.div>
        )}
      </header>

      {/* ===== PORTFOLIO CONTENT ===== */}
      <div ref={portfolioRef} className="relative" style={{ background: bg }}>

        {/* Hero Section */}
        <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20" style={{ background: bg }}>
          <div className="absolute inset-0 z-0"><Hero3D /></div>
          <div className="absolute inset-0 z-10" style={{ background: isDark ? `linear-gradient(180deg, ${bg}40 0%, ${bg}70 100%)` : `linear-gradient(180deg, ${bg}30 0%, ${bg}60 100%)` }} />
          <div className="relative z-20 w-full max-w-6xl mx-auto px-4 md:px-6 py-20">
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
              <div className="flex-1 text-center md:text-left">
                <motion.div initial="hidden" animate="visible" variants={fadeUp}>
                  <motion.h1 variants={fadeUp} className="text-2xl md:text-3xl font-light" style={{ color: textMuted }}>Hey! I'm <span className="font-bold" style={{ color: text }}>{data.name || 'Nighat Naseem'}</span></motion.h1>
                  <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mt-2">
                    <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>{data.title || 'UI/UX Designer & Full-Stack Developer'}</span>
                  </motion.h2>
                  <motion.p variants={fadeUp} className="text-base md:text-lg mt-4 max-w-lg" style={{ color: textMuted }}>{data.about || 'Software Engineering undergrad who builds responsive websites, mobile app interfaces, and clean digital experiences, then makes them look good with a designer\'s eye for detail.'}</motion.p>
                  <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-6">
                    <a href="#contact" className="px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:scale-105" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}dd)` }}>Get in Touch</a>
                    <div className="flex gap-3 items-center">
                      {/* WhatsApp Icon */}
                      <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg" style={{ background: '#25D366', color: '#ffffff' }}><i className="fab fa-whatsapp text-lg" /></a>
                      {/* LinkedIn Icon */}
                      {data.socialLinks?.linkedin && (
                        <a href={data.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110" style={{ border: `1px solid ${border}`, color: textMuted }}>
                          <i className="fab fa-linkedin-in" />
                        </a>
                      )}
                      {/* GitHub Icon */}
                      {data.socialLinks?.github && (
                        <a href={data.socialLinks.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110" style={{ border: `1px solid ${border}`, color: textMuted }}>
                          <i className="fab fa-github" />
                        </a>
                      )}
                      {/* Twitter Icon */}
                      {data.socialLinks?.twitter && (
                        <a href={data.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110" style={{ border: `1px solid ${border}`, color: textMuted }}>
                          <i className="fab fa-twitter" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                  <motion.div variants={fadeUp} className="flex gap-8 mt-8">
                    <div><div className="text-2xl font-bold" style={{ color: accent }}>{data.projects?.length || 0}</div><div className="text-xs" style={{ color: textMuted }}>Projects</div></div>
                    <div><div className="text-2xl font-bold" style={{ color: accent }}>{data.skills?.length || 0}</div><div className="text-xs" style={{ color: textMuted }}>Skills</div></div>
                  </motion.div>
                </motion.div>
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex-1 flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                  <div className="absolute inset-0 rounded-full border-2 animate-spin-slow" style={{ borderColor: `${accent}30` }} />
                  <div className="absolute inset-0 rounded-full border-2 animate-spin-slow-reverse" style={{ borderColor: `${accent}15` }} />
                  <div className="w-full h-full rounded-full overflow-hidden border-4" style={{ borderColor: `${accent}40` }}>
                    {data.profileImage ? <img src={data.profileImage} alt={data.name || 'Profile'} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-6xl" style={{ background: `${accent}20`, color: accent }}>{data.name?.charAt(0) || 'N'}</div>}
                  </div>
                  <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl text-xs font-medium backdrop-blur-sm" style={{ background: `${bg}cc`, border: `1px solid ${border}` }}>
                    <span style={{ color: accent }}>✦</span> {data.title?.split(' ').slice(0, 2).join(' ') || 'Developer'}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" ref={ref} className="py-20 px-4 relative z-10" style={{ background: bg }}>
          <div className="max-w-6xl mx-auto">
            <motion.div initial="hidden" animate={controls} variants={fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold" style={{ color: text }}>About Me</h2>
              <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}88)` }} />
            </motion.div>
            <motion.div initial="hidden" animate={controls} variants={staggerContainer} className="grid md:grid-cols-2 gap-8">
              <motion.div variants={fadeIn} className="p-6 rounded-2xl" style={{ background: surface, border: `1px solid ${border}` }}>
                <p className="leading-relaxed" style={{ color: textMuted }}>{data.about || 'I am a passionate developer with expertise in building modern web applications. I love creating beautiful, functional, and user-friendly digital experiences.'}</p>
              </motion.div>
              <motion.div variants={fadeIn} className="space-y-4">
                <div className="p-4 rounded-xl" style={{ background: surface, border: `1px solid ${border}` }}><h3 className="font-semibold" style={{ color: text }}>📍 Location</h3><p style={{ color: textMuted }}>Pakistan</p></div>
                {data.education?.degree && <div className="p-4 rounded-xl" style={{ background: surface, border: `1px solid ${border}` }}><h3 className="font-semibold" style={{ color: text }}>🎓 Education</h3><p style={{ color: textMuted }}>{data.education.degree}</p>{data.education.institution && <p className="text-sm" style={{ color: textMuted }}>{data.education.institution} · {data.education.year}</p>}</div>}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 px-4 relative z-10" style={{ background: cardBg }}>
          <div className="max-w-6xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold" style={{ color: text }}>My Skills</h2>
              <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}88)` }} />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-wrap justify-center gap-3">
              {data.skills?.map((skill, index) => (
                <motion.span key={index} variants={scaleIn} transition={{ delay: index * 0.05 }} className="px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg" style={{ background: isDark ? `${accent}25` : `${accent}15`, border: `1px solid ${isDark ? `${accent}30` : `${accent}25`}`, color: accent }}>{skill}</motion.span>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 relative z-10" style={{ background: bg }}>
          <div className="max-w-6xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold" style={{ color: text }}>My Projects</h2>
              <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}88)` }} />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.projects?.map((project, index) => (
                <motion.div key={index} variants={scaleIn} transition={{ delay: index * 0.1 }} className="group p-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer" style={{ background: surface, border: `1px solid ${border}` }}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${accent}20` }}><i className="fas fa-code" style={{ color: accent }} /></div>
                    {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-sm transition-colors" style={{ color: textMuted }}><i className="fas fa-arrow-up-right-from-square" /></a>}
                  </div>
                  <h3 className="text-lg font-semibold" style={{ color: text }}>{project.name}</h3>
                  <p className="text-sm mt-2" style={{ color: textMuted }}>{project.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Experience Section */}
        {data.experience?.length > 0 && (
          <section id="experience" className="py-20 px-4 relative z-10" style={{ background: cardBg }}>
            <div className="max-w-6xl mx-auto">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold" style={{ color: text }}>Experience</h2>
                <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}88)` }} />
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-4 max-w-3xl mx-auto">
                {data.experience.map((exp, index) => (
                  <motion.div key={index} variants={fadeIn} className="p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02]" style={{ background: surface, border: `1px solid ${border}` }}>
                    <div className="flex flex-wrap justify-between items-start gap-2">
                      <div><h3 className="text-lg font-semibold" style={{ color: text }}>{exp.title}</h3><p style={{ color: textMuted }}>{exp.company}</p></div>
                      {exp.year && <span className="px-3 py-1 rounded-full text-xs" style={{ background: `${accent}20`, color: accent }}>{exp.year}</span>}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 relative z-10" style={{ background: cardBg }}>
          <div className="max-w-6xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold" style={{ color: text }}>Get in Touch</h2>
              <div className="w-20 h-1 mx-auto mt-4 rounded-full" style={{ background: `linear-gradient(90deg, ${accent}, ${accent}88)` }} />
              <p className="mt-4" style={{ color: textMuted }}>Let's build something amazing together</p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="max-w-2xl mx-auto">
              <div className="p-8 rounded-2xl" style={{ background: surface, border: `1px solid ${border}` }}>
                <div className="space-y-4">
                  {/* WhatsApp Contact */}
                  <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02]" style={{ background: cardBg }}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#25D366' }}><i className="fab fa-whatsapp text-white text-lg" /></div>
                    <div><p className="text-sm font-medium" style={{ color: text }}>WhatsApp</p><p className="text-xs" style={{ color: textMuted }}>Chat with me</p></div>
                  </a>
                  {/* GitHub Contact */}
                  {data.socialLinks?.github && (
                    <a href={data.socialLinks.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02]" style={{ background: cardBg }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${accent}20` }}><i className="fab fa-github" style={{ color: accent }} /></div>
                      <div><p className="text-sm font-medium" style={{ color: text }}>GitHub</p><p className="text-xs" style={{ color: textMuted }}>{data.socialLinks.github}</p></div>
                    </a>
                  )}
                  {/* LinkedIn Contact */}
                  {data.socialLinks?.linkedin && (
                    <a href={data.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02]" style={{ background: cardBg }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${accent}20` }}><i className="fab fa-linkedin" style={{ color: accent }} /></div>
                      <div><p className="text-sm font-medium" style={{ color: text }}>LinkedIn</p><p className="text-xs" style={{ color: textMuted }}>{data.socialLinks.linkedin}</p></div>
                    </a>
                  )}
                  {/* Twitter Contact */}
                  {data.socialLinks?.twitter && (
                    <a href={data.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02]" style={{ background: cardBg }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${accent}20` }}><i className="fab fa-twitter" style={{ color: accent }} /></div>
                      <div><p className="text-sm font-medium" style={{ color: text }}>Twitter</p><p className="text-xs" style={{ color: textMuted }}>{data.socialLinks.twitter}</p></div>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <footer className="py-8 px-4 border-t relative z-10" style={{ borderColor: border, background: bg }}>
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-sm" style={{ color: textMuted }}>© {new Date().getFullYear()} {data.name || 'Your Name'}. Built with ❤️</p>
          </div>
        </footer>
      </div>

      {/* ===== BUTTONS - SIRF NORMAL VIEW MEIN ===== */}
      {!isSharedView && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 flex gap-3 md:gap-4">
          <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} onClick={downloadPDF} disabled={pdfLoading} className="px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-xs md:text-sm font-medium shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 flex items-center gap-2 disabled:opacity-50">
            <i className={`fas ${pdfLoading ? 'fa-spinner fa-spin' : 'fa-file-pdf'}`} />
            <span className="hidden sm:inline">{pdfLoading ? 'Generating...' : 'Download PDF'}</span>
            <span className="sm:hidden">{pdfLoading ? '...' : 'PDF'}</span>
          </motion.button>
          <motion.button whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} onClick={generateLink} disabled={isLoading} className="px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-full text-xs md:text-sm font-medium shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all duration-300 flex items-center gap-2 disabled:opacity-50">
            <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : 'fa-link'}`} />
            <span className="hidden sm:inline">{isLoading ? 'Generating...' : 'Generate Link'}</span>
            <span className="sm:hidden">{isLoading ? '...' : 'Link'}</span>
          </motion.button>
        </div>
      )}
    </div>
  );
}

export default Portfolio;