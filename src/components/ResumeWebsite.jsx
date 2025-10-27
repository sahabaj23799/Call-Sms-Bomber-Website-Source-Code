import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ResumeWebsite() {
  const [activeSkill, setActiveSkill] = useState(null);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  const skills = [
    "JavaScript", "React", "Tailwind CSS", "Node.js",
    "PHP (Slim)", "Cloudflare Workers", "Python", "Supabase",
    "Firebase / Pyrebase", "Web3.js / Solidity (basic)",
    "Telegram bots / MadelineProto", "API Design / Rate limiting"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 text-slate-900 p-6 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: profile */}
        <aside className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center sticky top-6 hover-lift"
          >
            <motion.div 
              className="w-36 h-36 rounded-full overflow-hidden shadow-lg ring-4 ring-sky-100"
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sahabaj"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            <motion.h1 
              className="mt-4 text-2xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              SAHABAJ ALAM
            </motion.h1>
            
            <p className="text-sm text-slate-500 mt-1 text-center">
              Product Support • Community Builder • Fullstack & Web3 Enthusiast
            </p>

            <div className="mt-6 w-full">
              <h3 className="text-sm text-slate-600 font-medium mb-3">Contact</h3>
              <motion.ul 
                className="text-sm text-slate-700 space-y-2"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.li variants={itemVariants} className="flex items-center gap-2 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer">
                  <span>📧</span>
                  <a href="mailto:your.email@example.com" className="text-sky-600 hover:text-sky-700">
                    your.email@example.com
                  </a>
                </motion.li>
                <motion.li variants={itemVariants} className="flex items-center gap-2 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer">
                  <span>🔗</span>
                  <a href="#" className="text-sky-600 hover:text-sky-700">
                    github.com/yourhandle
                  </a>
                </motion.li>
                <motion.li variants={itemVariants} className="flex items-center gap-2 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer">
                  <span>🌐</span>
                  <a href="#" className="text-sky-600 hover:text-sky-700">
                    your-website.com
                  </a>
                </motion.li>
                <motion.li variants={itemVariants} className="flex items-center gap-2 hover:bg-slate-50 p-2 rounded-lg transition-colors">
                  <span>📍</span>
                  <span>Location: India</span>
                </motion.li>
              </motion.ul>
            </div>

            <div className="mt-6 w-full">
              <h3 className="text-sm text-slate-600 font-medium mb-3">Skills</h3>
              <motion.div 
                className="grid grid-cols-2 gap-2 text-xs"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {skills.map((skill, index) => (
                  <motion.span
                    key={skill}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, backgroundColor: "#0ea5e9", color: "#ffffff" }}
                    onHoverStart={() => setActiveSkill(skill)}
                    onHoverEnd={() => setActiveSkill(null)}
                    className="px-2 py-1 bg-slate-100 rounded cursor-pointer transition-all"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            <motion.div 
              className="mt-6 w-full"
              whileHover={{ scale: 1.02 }}
            >
              <a
                href="/resume.pdf"
                className="block text-center w-full py-3 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:from-sky-700 hover:to-blue-700"
              >
                📄 Download Resume
              </a>
            </motion.div>
          </motion.div>
        </aside>

        {/* Right column: content */}
        <main className="lg:col-span-2 space-y-6">
          {/* Summary Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-md p-6 hover-lift"
            id="summary"
          >
            <h2 className="text-xl font-semibold text-sky-600 flex items-center gap-2">
              <span>👤</span> Summary
            </h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              Product support candidate with practical experience building and supporting mobile apps and web APIs. I bring product empathy, hands‑on technical skills across frontend, backend, and Web3, and community moderation & growth experience from crypto projects. Passionate about building user-first products and helping users succeed.
            </p>

            <motion.div 
              className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div 
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="p-3 bg-gradient-to-br from-sky-50 to-blue-50 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="text-xs text-slate-500">Experience</div>
                <div className="font-medium text-sky-700">3+ Projects</div>
              </motion.div>
              <motion.div 
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="text-xs text-slate-500">Available</div>
                <div className="font-medium text-green-700">Immediate</div>
              </motion.div>
              <motion.div 
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="text-xs text-slate-500">Languages</div>
                <div className="font-medium text-purple-700">EN / BN</div>
              </motion.div>
            </motion.div>
          </motion.section>

          {/* Work Experience Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-md p-6 hover-lift"
            id="experience"
          >
            <h2 className="text-xl font-semibold text-sky-600 flex items-center gap-2">
              <span>💼</span> Work Experience
            </h2>

            <div className="mt-4 space-y-6">
              <motion.div
                whileHover={{ x: 5 }}
                className="border-l-4 border-sky-500 pl-4 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-lg">Product Support — Mobiroller</h3>
                    <div className="text-xs text-slate-500 mt-1">Mobiroller • Turkey — 2023 • 5 months</div>
                  </div>
                </div>
                <ul className="mt-3 space-y-2 text-slate-700">
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-sky-500 mt-1">•</span>
                    <span>Provided product and user support for mobile app customers, handling feature requests and troubleshooting issues.</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-sky-500 mt-1">•</span>
                    <span>Collaborated with dev teams to reproduce bugs, wrote clear reproduction steps, and validated fixes on staging.</span>
                  </motion.li>
                  <motion.li 
                    whileHover={{ x: 5 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-sky-500 mt-1">•</span>
                    <span>Helped onboard new users and created short knowledge snippets to reduce repeat questions.</span>
                  </motion.li>
                </ul>
              </motion.div>

              <motion.div
                whileHover={{ x: 5 }}
                className="border-l-4 border-blue-500 pl-4 transition-all"
              >
                <h3 className="font-medium text-lg">Freelance / Projects</h3>
                <div className="text-xs text-slate-500 mt-1">(Web, Bots, APIs, Crypto tooling)</div>
                <ul className="mt-3 space-y-2 text-slate-700">
                  {[
                    "QR Code Generator API (PHP → planned Cloudflare Workers migration) — built with Slim, Endroid QR, Monolog, Dotenv, rate limits and CORS.",
                    "Telegram automation & file hosting bots — Python (python-telegram-bot), Firebase + TinyURL integrations, referral system.",
                    "Quiz web app (hackathon) using Supabase: registration, timed papers, auto‑submit and scoring.",
                    "Crypto education series (Crypto 101): content creation, long-term curriculum planning, and community engagement.",
                    "Prototype blockchain work & tools: Web3.js-based projects, token design thinking and small chain experiments (BunkNet)."
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      whileHover={{ x: 5 }}
                      className="flex items-start gap-2"
                    >
                      <span className="text-blue-500 mt-1">•</span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.section>

          {/* Projects Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-md p-6 hover-lift"
            id="projects"
          >
            <h2 className="text-xl font-semibold text-sky-600 flex items-center gap-2">
              <span>🚀</span> Selected Projects & Highlights
            </h2>
            <div className="mt-4 space-y-4 text-slate-700">
              {[
                {
                  title: "QR Code API (PHP)",
                  desc: "Full featured API supporting PNG/SVG, logo embedding, color options, rate limiting and usage stats. Planned port to Cloudflare Workers for global edge performance.",
                  color: "from-sky-500 to-blue-500"
                },
                {
                  title: "Telegram File Host Bot",
                  desc: "Hosts HTML/ZIP files on Firebase, includes referral-based upload bonuses and URL shortening.",
                  color: "from-blue-500 to-indigo-500"
                },
                {
                  title: "Quiz App (Supabase)",
                  desc: "Admin-driven streams, subjects, timed papers with auto-submit and scoring for hackathon use.",
                  color: "from-indigo-500 to-purple-500"
                },
                {
                  title: "Crypto 101 Series",
                  desc: "Long-form curriculum and community-driven teaching series aimed at helping beginners become power users.",
                  color: "from-purple-500 to-pink-500"
                }
              ].map((project, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, x: 5 }}
                  className="p-4 rounded-lg bg-gradient-to-r from-slate-50 to-slate-100 hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-1 h-full bg-gradient-to-b ${project.color} rounded-full`}></div>
                    <div>
                      <strong className="text-sky-700">{project.title}</strong>
                      <span className="text-slate-600"> — {project.desc}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Tech Stack Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="bg-white rounded-2xl shadow-md p-6 hover-lift"
            id="techstack"
          >
            <h2 className="text-xl font-semibold text-sky-600 flex items-center gap-2">
              <span>⚡</span> Tech Stack & Tools
            </h2>
            <motion.div 
              className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-slate-700"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {[
                "React / Next.js", "Tailwind CSS", "Node.js / Express", "PHP (Slim)",
                "Cloudflare Workers", "Python / Playwright", "Firebase / Pyrebase", "Supabase",
                "Web3.js / Solidity (basic)", "Telegram Bots", "Monolog / Endroid QR", "Version Control / Git"
              ].map((tech, index) => (
                <motion.div
                  key={tech}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="p-3 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg hover:shadow-md transition-all cursor-pointer text-center"
                >
                  {tech}
                </motion.div>
              ))}
            </motion.div>
          </motion.section>

          {/* What I Bring Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl shadow-md p-6 hover-lift"
            id="contact"
          >
            <h2 className="text-xl font-semibold text-sky-600 flex items-center gap-2">
              <span>✨</span> What I Bring to Product Support
            </h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              {[
                { icon: "💡", text: "Product empathy — I've worked directly with users at Mobiroller and on multiple community projects." },
                { icon: "🔧", text: "Technical translation — able to reproduce issues, create clear bug reports, and validate fixes with engineering teams." },
                { icon: "👥", text: "Community moderation experience — active in crypto communities, onboarding users, and reducing churn through helpful content." },
                { icon: "🚀", text: "Fast learner — comfortable across web, mobile, backend and Web3 stacks to help users across product areas." }
              ].map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5, scale: 1.01 }}
                  className="flex items-start gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-all"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span>{item.text}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 flex gap-3 flex-wrap">
              <motion.a 
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-sky-600 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
              >
                💬 Message Me
              </motion.a>
              <motion.a 
                href="/resume.pdf"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border-2 border-sky-600 text-sky-600 rounded-xl hover:bg-sky-50 transition-all font-medium"
              >
                📥 Download PDF
              </motion.a>
            </div>
          </motion.section>
        </main>
      </div>

      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-10 text-center text-sm text-slate-500"
      >
        <p>Built with ❤️ • React + Tailwind CSS + Framer Motion</p>
        <p className="text-xs mt-1">© 2025 Sahabaj Alam • All rights reserved</p>
      </motion.footer>
    </div>
  );
}
