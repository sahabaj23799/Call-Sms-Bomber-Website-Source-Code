import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function App() {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-6 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left column: profile */}
        <aside className="lg:col-span-1 bg-white rounded-2xl shadow-md p-6 flex flex-col items-center">
          <div className="w-36 h-36 rounded-full overflow-hidden shadow-lg grid place-items-center bg-gradient-to-br from-sky-50 to-indigo-50">
            <img
              src="/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageLoaded(false)}
            />
            {!imageLoaded && (
              <span className="text-3xl font-bold text-sky-700">SA</span>
            )}
          </div>
          <h1 className="mt-4 text-2xl font-bold">SAHABAJ ALAM</h1>
          <p className="text-sm text-slate-500 mt-1 text-center">
            Product Support • Community Builder • Fullstack & Web3 Enthusiast
          </p>

          <div className="mt-6 w-full">
            <h3 className="text-sm text-slate-600 font-medium">Contact</h3>
            <ul className="mt-2 text-sm text-slate-700 space-y-1">
              <li>
                📧 Email:{' '}
                <a href="mailto:your.email@example.com" className="text-sky-600">
                  your.email@example.com
                </a>
              </li>
              <li>
                🔗 GitHub:{' '}
                <a href="#" className="text-sky-600">
                  github.com/yourhandle
                </a>
              </li>
              <li>
                🌐 Website:{' '}
                <a href="#" className="text-sky-600">
                  your-website.com
                </a>
              </li>
              <li>📍 Location: India</li>
            </ul>
          </div>

          <div className="mt-6 w-full">
            <h3 className="text-sm text-slate-600 font-medium">Skills</h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <span className="px-2 py-1 bg-slate-100 rounded">JavaScript</span>
              <span className="px-2 py-1 bg-slate-100 rounded">React</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Tailwind CSS</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Node.js</span>
              <span className="px-2 py-1 bg-slate-100 rounded">PHP (Slim)</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Cloudflare Workers</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Python</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Supabase</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Firebase / Pyrebase</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Web3.js / Solidity (basic)</span>
              <span className="px-2 py-1 bg-slate-100 rounded">Telegram bots / MadelineProto</span>
              <span className="px-2 py-1 bg-slate-100 rounded">API Design / Rate limiting</span>
            </div>
          </div>

          <div className="mt-6 w-full">
            <a
              href="/resume.pdf"
              className="block text-center w-full py-2 rounded-xl bg-sky-600 text-white font-medium shadow hover:bg-sky-700 transition-colors"
            >
              Download Resume
            </a>
          </div>
        </aside>

        {/* Right column: content */}
        <main className="lg:col-span-2 space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Summary</h2>
            <p className="mt-3 text-slate-700 leading-relaxed">
              Product support candidate with practical experience building and supporting mobile apps and web APIs. I bring product empathy, hands‑on technical skills across frontend, backend, and Web3, and community moderation & growth experience from crypto projects. Passionate about building user-first products and helping users succeed.
            </p>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 rounded">
                <div className="text-xs text-slate-500">Experience</div>
                <div className="font-medium">3+ Projects</div>
              </div>
              <div className="p-3 bg-slate-50 rounded">
                <div className="text-xs text-slate-500">Available</div>
                <div className="font-medium">Immediate</div>
              </div>
              <div className="p-3 bg-slate-50 rounded">
                <div className="text-xs text-slate-500">Languages</div>
                <div className="font-medium">EN / BN (Bengali preference)</div>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Work Experience</h2>

            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Product Support — Mobiroller</h3>
                    <div className="text-xs text-slate-500">Mobiroller • Turkey — 2023 • 5 months</div>
                  </div>
                </div>
                <ul className="mt-2 list-disc list-inside text-slate-700">
                  <li>Provided product and user support for mobile app customers, handling feature requests and troubleshooting issues.</li>
                  <li>Collaborated with dev teams to reproduce bugs, wrote clear reproduction steps, and validated fixes on staging.</li>
                  <li>Helped onboard new users and created short knowledge snippets to reduce repeat questions.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium">Freelance / Projects</h3>
                <div className="text-xs text-slate-500">(Web, Bots, APIs, Crypto tooling)</div>
                <ul className="mt-2 list-disc list-inside text-slate-700 space-y-1">
                  <li>QR Code Generator API (PHP → planned Cloudflare Workers migration) — built with Slim, Endroid QR, Monolog, Dotenv, rate limits and CORS.</li>
                  <li>Telegram automation & file hosting bots — Python (python-telegram-bot), Firebase + TinyURL integrations, referral system.</li>
                  <li>Quiz web app (hackathon) using Supabase: registration, timed papers, auto‑submit and scoring.</li>
                  <li>Crypto education series (Crypto 101): content creation, long-term curriculum planning, and community engagement.</li>
                  <li>Prototype blockchain work & tools: Web3.js-based projects, token design thinking and small chain experiments (BunkNet).</li>
                </ul>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Selected Projects & Highlights</h2>
            <div className="mt-3 space-y-3 text-slate-700">
              <div>
                <strong>QR Code API (PHP)</strong> — Full featured API supporting PNG/SVG, logo embedding, color options, rate limiting and usage stats. Planned port to Cloudflare Workers for global edge performance.
              </div>
              <div>
                <strong>Telegram File Host Bot</strong> — Hosts HTML/ZIP files on Firebase, includes referral-based upload bonuses and URL shortening.
              </div>
              <div>
                <strong>Quiz App (Supabase)</strong> — Admin-driven streams, subjects, timed papers with auto-submit and scoring for hackathon use.
              </div>
              <div>
                <strong>Crypto 101 Series</strong> — Long-form curriculum and community-driven teaching series aimed at helping beginners become power users.
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Tech Stack & Tools</h2>
            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-slate-700">
              <div className="p-3 bg-slate-50 rounded">React / Next.js</div>
              <div className="p-3 bg-slate-50 rounded">Tailwind CSS</div>
              <div className="p-3 bg-slate-50 rounded">Node.js / Express</div>
              <div className="p-3 bg-slate-50 rounded">PHP (Slim)</div>
              <div className="p-3 bg-slate-50 rounded">Cloudflare Workers</div>
              <div className="p-3 bg-slate-50 rounded">Python / Playwright</div>
              <div className="p-3 bg-slate-50 rounded">Firebase / Pyrebase</div>
              <div className="p-3 bg-slate-50 rounded">Supabase</div>
              <div className="p-3 bg-slate-50 rounded">Web3.js / Solidity (basic)</div>
              <div className="p-3 bg-slate-50 rounded">Telegram Bots (python-telegram-bot / MadelineProto)</div>
              <div className="p-3 bg-slate-50 rounded">Monolog / Endroid QR</div>
              <div className="p-3 bg-slate-50 rounded">Version Control / Git</div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">What I Bring to Avici (Product Support)</h2>
            <ul className="mt-3 list-disc list-inside text-slate-700">
              <li>Product empathy — I’ve worked directly with users at Mobiroller and on multiple community projects.</li>
              <li>Technical translation — able to reproduce issues, create clear bug reports, and validate fixes with engineering teams.</li>
              <li>Community moderation experience — active in crypto communities, onboarding users, and reducing churn through helpful content.</li>
              <li>Fast learner — comfortable across web, mobile, backend and Web3 stacks to help users across product areas.</li>
            </ul>

            <div className="mt-4 flex gap-3">
              <a href="#contact" className="px-4 py-2 bg-sky-600 text-white rounded-xl shadow hover:bg-sky-700 transition-colors">Message Me</a>
              <a href="/resume.pdf" className="px-4 py-2 border rounded-xl hover:bg-slate-50">Download PDF</a>
            </div>
          </motion.section>
        </main>
      </div>

      <footer className="mt-10 text-center text-xs text-slate-500">
        Built with ❤️ • Tailwind + React • Content drafted with help from assistant.
      </footer>
    </div>
  )
}
