import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sun, 
  Moon, 
  Download, 
  Mail, 
  Github, 
  Globe, 
  MapPin,
  ChevronUp,
  Menu,
  X
} from "lucide-react";
import "./App.css";

export default function ResumeWebsite() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('summary');

  // Theme toggle
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Scroll to top functionality
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll detection for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Intersection Observer for active section highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-slate-900 text-slate-100' 
        : 'bg-slate-50 text-slate-900'
    } font-sans`}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              SAHABAJ ALAM
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['summary', 'experience', 'projects', 'skills', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors duration-200 ${
                    activeSection === item
                      ? 'text-sky-600 dark:text-sky-400'
                      : 'text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700"
            >
              <div className="px-4 py-2 space-y-2">
                {['summary', 'experience', 'projects', 'skills', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className={`block w-full text-left py-2 px-3 rounded-lg capitalize transition-colors ${
                      activeSection === item
                        ? 'bg-sky-100 dark:bg-sky-900 text-sky-600 dark:text-sky-400'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <div className="pt-16 p-6 md:p-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: profile */}
          <aside className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className={`rounded-2xl shadow-lg p-6 flex flex-col items-center ${
                isDarkMode ? 'bg-slate-800' : 'bg-white'
              }`}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="w-36 h-36 rounded-full overflow-hidden shadow-lg ring-4 ring-sky-200 dark:ring-sky-800"
              >
                <img
                  src="/profile.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQ0IiBoZWlnaHQ9IjE0NCIgdmlld0JveD0iMCAwIDE0NCAxNDQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNDQiIGhlaWdodD0iMTQ0IiBmaWxsPSIjRjFGNkY5Ii8+CjxjaXJjbGUgY3g9IjcyIiBjeT0iNTciIHI9IjI0IiBmaWxsPSIjOTQ5NEE1Ii8+CjxwYXRoIGQ9Ik0zNiAxMTdDNDIgMTA1IDU3IDEwNSA3MiAxMDVDODcgMTA1IDEwMiAxMDUgMTA4IDExN0gzNloiIGZpbGw9IiM5NDk0QTUiLz4KPC9zdmc+';
                  }}
                />
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 text-2xl font-bold text-center"
              >
                SAHABAJ ALAM
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-sm text-slate-500 dark:text-slate-400 mt-1 text-center"
              >
                Product Support • Community Builder • Fullstack & Web3 Enthusiast
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 w-full"
              >
                <h3 className="text-sm text-slate-600 dark:text-slate-400 font-medium">Contact</h3>
                <ul className="mt-2 text-sm text-slate-700 dark:text-slate-300 space-y-2">
                  <li className="flex items-center space-x-2">
                    <Mail size={16} className="text-sky-600" />
                    <a href="mailto:your.email@example.com" className="text-sky-600 hover:text-sky-700 dark:text-sky-400">
                      your.email@example.com
                    </a>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Github size={16} className="text-sky-600" />
                    <a href="#" className="text-sky-600 hover:text-sky-700 dark:text-sky-400">
                      github.com/yourhandle
                    </a>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Globe size={16} className="text-sky-600" />
                    <a href="#" className="text-sky-600 hover:text-sky-700 dark:text-sky-400">
                      your-website.com
                    </a>
                  </li>
                  <li className="flex items-center space-x-2">
                    <MapPin size={16} className="text-sky-600" />
                    <span>India</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 w-full"
              >
                <h3 className="text-sm text-slate-600 dark:text-slate-400 font-medium">Skills</h3>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                  {[
                    'JavaScript', 'React', 'Tailwind CSS', 'Node.js',
                    'PHP (Slim)', 'Cloudflare Workers', 'Python', 'Supabase',
                    'Firebase', 'Web3.js', 'Telegram bots', 'API Design'
                  ].map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className={`px-2 py-1 rounded transition-colors ${
                        isDarkMode 
                          ? 'bg-slate-700 hover:bg-slate-600' 
                          : 'bg-slate-100 hover:bg-slate-200'
                      }`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-6 w-full"
              >
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="/resume.pdf"
                  className="flex items-center justify-center w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-medium shadow-lg transition-colors"
                >
                  <Download size={16} className="mr-2" />
                  Download Resume
                </motion.a>
              </motion.div>
            </motion.div>
          </aside>

          {/* Right column: content */}
          <main className="lg:col-span-2 space-y-6">
            {/* Summary Section */}
            <motion.section
              id="summary"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`rounded-2xl shadow-lg p-6 ${
                isDarkMode ? 'bg-slate-800' : 'bg-white'
              }`}
            >
              <h2 className="text-2xl font-semibold mb-4">Summary</h2>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                Product support candidate with practical experience building and supporting mobile apps and web APIs. 
                I bring product empathy, hands‑on technical skills across frontend, backend, and Web3, and community 
                moderation & growth experience from crypto projects. Passionate about building user-first products 
                and helping users succeed.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'Experience', value: '3+ Projects' },
                  { label: 'Available', value: 'Immediate' },
                  { label: 'Languages', value: 'EN / BN (Bengali preference)' }
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-lg transition-colors ${
                      isDarkMode ? 'bg-slate-700' : 'bg-slate-50'
                    }`}
                  >
                    <div className="text-xs text-slate-500 dark:text-slate-400">{item.label}</div>
                    <div className="font-medium">{item.value}</div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Experience Section */}
            <motion.section
              id="experience"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`rounded-2xl shadow-lg p-6 ${
                isDarkMode ? 'bg-slate-800' : 'bg-white'
              }`}
            >
              <h2 className="text-2xl font-semibold mb-6">Work Experience</h2>

              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="border-l-4 border-sky-500 pl-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-medium">Product Support — Mobiroller</h3>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    Mobiroller • Turkey — 2023 • 5 months
                  </div>
                  <ul className="text-slate-700 dark:text-slate-300 space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Provided product and user support for mobile app customers, handling feature requests and troubleshooting issues.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Collaborated with dev teams to reproduce bugs, wrote clear reproduction steps, and validated fixes on staging.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Helped onboard new users and created short knowledge snippets to reduce repeat questions.
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="border-l-4 border-sky-500 pl-4"
                >
                  <h3 className="text-lg font-medium mb-2">Freelance / Projects</h3>
                  <div className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                    (Web, Bots, APIs, Crypto tooling)
                  </div>
                  <ul className="text-slate-700 dark:text-slate-300 space-y-2">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      QR Code Generator API (PHP → planned Cloudflare Workers migration) — built with Slim, Endroid QR, Monolog, Dotenv, rate limits and CORS.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Telegram automation & file hosting bots — Python (python-telegram-bot), Firebase + TinyURL integrations, referral system.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Quiz web app (hackathon) using Supabase: registration, timed papers, auto‑submit and scoring.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Crypto education series (Crypto 101): content creation, long-term curriculum planning, and community engagement.
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      Prototype blockchain work & tools: Web3.js-based projects, token design thinking and small chain experiments (BunkNet).
                    </li>
                  </ul>
                </motion.div>
              </div>
            </motion.section>

            {/* Projects Section */}
            <motion.section
              id="projects"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`rounded-2xl shadow-lg p-6 ${
                isDarkMode ? 'bg-slate-800' : 'bg-white'
              }`}
            >
              <h2 className="text-2xl font-semibold mb-6">Selected Projects & Highlights</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: "QR Code API (PHP)",
                    description: "Full featured API supporting PNG/SVG, logo embedding, color options, rate limiting and usage stats. Planned port to Cloudflare Workers for global edge performance.",
                    tech: ["PHP", "Slim", "Cloudflare Workers"]
                  },
                  {
                    title: "Telegram File Host Bot",
                    description: "Hosts HTML/ZIP files on Firebase, includes referral-based upload bonuses and URL shortening.",
                    tech: ["Python", "Firebase", "Telegram API"]
                  },
                  {
                    title: "Quiz App (Supabase)",
                    description: "Admin-driven streams, subjects, timed papers with auto-submit and scoring for hackathon use.",
                    tech: ["React", "Supabase", "JavaScript"]
                  },
                  {
                    title: "Crypto 101 Series",
                    description: "Long-form curriculum and community-driven teaching series aimed at helping beginners become power users.",
                    tech: ["Content Creation", "Community Management"]
                  }
                ].map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      isDarkMode 
                        ? 'bg-slate-700 border-slate-600 hover:border-sky-500' 
                        : 'bg-slate-50 border-slate-200 hover:border-sky-300'
                    }`}
                  >
                    <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs rounded bg-sky-100 dark:bg-sky-900 text-sky-700 dark:text-sky-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Skills Section */}
            <motion.section
              id="skills"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`rounded-2xl shadow-lg p-6 ${
                isDarkMode ? 'bg-slate-800' : 'bg-white'
              }`}
            >
              <h2 className="text-2xl font-semibold mb-6">Tech Stack & Tools</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  'React / Next.js', 'Tailwind CSS', 'Node.js / Express', 'PHP (Slim)',
                  'Cloudflare Workers', 'Python / Playwright', 'Firebase / Pyrebase', 'Supabase',
                  'Web3.js / Solidity', 'Telegram Bots', 'Monolog / Endroid QR', 'Version Control / Git'
                ].map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    whileHover={{ scale: 1.05 }}
                    className={`p-3 rounded-lg text-sm text-center transition-colors ${
                      isDarkMode 
                        ? 'bg-slate-700 hover:bg-slate-600' 
                        : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    {tech}
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Contact Section */}
            <motion.section
              id="contact"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className={`rounded-2xl shadow-lg p-6 ${
                isDarkMode ? 'bg-slate-800' : 'bg-white'
              }`}
            >
              <h2 className="text-2xl font-semibold mb-6">What I Bring to Avici (Product Support)</h2>
              <ul className="text-slate-700 dark:text-slate-300 space-y-3 mb-6">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Product empathy — I've worked directly with users at Mobiroller and on multiple community projects.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Technical translation — able to reproduce issues, create clear bug reports, and validate fixes with engineering teams.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Community moderation experience — active in crypto communities, onboarding users, and reducing churn through helpful content.
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-sky-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                  Fast learner — comfortable across web, mobile, backend and Web3 stacks to help users across product areas.
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#contact"
                  className="flex-1 px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-lg text-center font-medium transition-colors"
                >
                  Message Me
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/resume.pdf"
                  className="flex-1 px-6 py-3 border-2 border-sky-600 text-sky-600 hover:bg-sky-600 hover:text-white rounded-xl text-center font-medium transition-colors"
                >
                  Download PDF
                </motion.a>
              </div>
            </motion.section>
          </main>
        </div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center text-sm text-slate-500 dark:text-slate-400"
        >
          Built with ❤️ • Tailwind + React • Content drafted with help from assistant.
        </motion.footer>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 p-3 bg-sky-600 hover:bg-sky-700 text-white rounded-full shadow-lg z-50 transition-colors"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}