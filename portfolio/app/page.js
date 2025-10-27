"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import { useTheme } from "next-themes";
import Image from "next/image";
import clsx from "clsx";

const projects = [
  {
    title: "QR Code API (PHP)",
    tag: "Backend",
    description:
      "PNG/SVG, logo embed, colors, rate limits. Port to CF Workers planned.",
  },
  {
    title: "Telegram File Host Bot",
    tag: "Bots",
    description:
      "Hosts HTML/ZIP on Firebase, referral bonuses, URL shortening.",
  },
  {
    title: "Quiz App (Supabase)",
    tag: "Web",
    description:
      "Admin streams, timed papers, auto-submit and scoring (hackathon).",
  },
  {
    title: "Crypto 101 Series",
    tag: "Community",
    description:
      "Long-form curriculum and community-driven teaching series.",
  },
];

const tags = ["All", "Web", "Backend", "Bots", "Community"];

export default function ResumeWebsite() {
  const { theme, setTheme } = useTheme();
  const [activeTag, setActiveTag] = useState("All");
  const filtered = useMemo(() => {
    if (activeTag === "All") return projects;
    return projects.filter((p) => p.tag === activeTag);
  }, [activeTag]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-black dark:text-zinc-100 p-6 md:p-10 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <aside className="lg:col-span-1 bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6 flex flex-col items-center">
          <div className="w-36 h-36 rounded-full overflow-hidden shadow-lg ring-2 ring-slate-200 dark:ring-zinc-800">
            <Image
              src="/profile.jpg"
              alt="Profile"
              width={144}
              height={144}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="mt-4 text-2xl font-bold">SAHABAJ ALAM</h1>
          <p className="text-sm text-slate-500 dark:text-zinc-400 mt-1 text-center">
            Product Support • Community Builder • Fullstack & Web3 Enthusiast
          </p>

          <div className="mt-6 w-full" id="contact-info">
            <h3 className="text-sm text-slate-600 dark:text-zinc-300 font-medium">
              Contact
            </h3>
            <ul className="mt-2 text-sm text-slate-700 dark:text-zinc-300 space-y-1">
              <li>
                📧 Email: <a href="mailto:your.email@example.com" className="text-sky-600">your.email@example.com</a>
              </li>
              <li>
                🔗 GitHub: <a href="#" className="text-sky-600">github.com/yourhandle</a>
              </li>
              <li>
                🌐 Website: <a href="#" className="text-sky-600">your-website.com</a>
              </li>
              <li>📍 Location: India</li>
            </ul>
          </div>

          <div className="mt-6 w-full">
            <h3 className="text-sm text-slate-600 dark:text-zinc-300 font-medium">
              Skills
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              {[
                "JavaScript",
                "React",
                "Tailwind CSS",
                "Node.js",
                "PHP (Slim)",
                "Cloudflare Workers",
                "Python",
                "Supabase",
                "Firebase / Pyrebase",
                "Web3.js / Solidity (basic)",
                "Telegram bots / MadelineProto",
                "API Design / Rate limiting",
              ].map((s) => (
                <span key={s} className="px-2 py-1 bg-slate-100 dark:bg-zinc-800 rounded">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 w-full">
            <a
              href="/resume.pdf"
              className="block text-center w-full py-2 rounded-xl bg-sky-600 text-white font-medium shadow hover:bg-sky-700"
            >
              Download Resume
            </a>
          </div>

          <button
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="mt-6 inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm hover:bg-slate-50 dark:hover:bg-zinc-800"
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
            <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
          </button>
        </aside>

        <main className="lg:col-span-2 space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Summary</h2>
            <p className="mt-3 text-slate-700 dark:text-zinc-300 leading-relaxed">
              Product support candidate with practical experience building and supporting mobile apps and web APIs. I bring product empathy, hands‑on technical skills across frontend, backend, and Web3, and community moderation & growth experience from crypto projects. Passionate about building user-first products and helping users succeed.
            </p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              {[{ label: "Experience", value: "3+ Projects" }, { label: "Available", value: "Immediate" }, { label: "Languages", value: "EN / BN (Bengali preference)" }].map(
                (item) => (
                  <div key={item.label} className="p-3 bg-slate-50 dark:bg-zinc-800 rounded">
                    <div className="text-xs text-slate-500 dark:text-zinc-400">
                      {item.label}
                    </div>
                    <div className="font-medium">{item.value}</div>
                  </div>
                ),
              )}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.35 }}
            className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Work Experience</h2>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">Product Support — Mobiroller</h3>
                    <div className="text-xs text-slate-500 dark:text-zinc-400">
                      Mobiroller • Turkey — 2023 • 5 months
                    </div>
                  </div>
                </div>
                <ul className="mt-2 list-disc list-inside text-slate-700 dark:text-zinc-300">
                  <li>
                    Provided product and user support for mobile app customers, handling feature requests and troubleshooting issues.
                  </li>
                  <li>
                    Collaborated with dev teams to reproduce bugs, wrote clear reproduction steps, and validated fixes on staging.
                  </li>
                  <li>
                    Helped onboard new users and created short knowledge snippets to reduce repeat questions.
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium">Freelance / Projects</h3>
                <div className="text-xs text-slate-500 dark:text-zinc-400">
                  (Web, Bots, APIs, Crypto tooling)
                </div>
                <ul className="mt-2 list-disc list-inside text-slate-700 dark:text-zinc-300 space-y-1">
                  <li>
                    QR Code Generator API (PHP → planned Cloudflare Workers migration) — built with Slim, Endroid QR, Monolog, Dotenv, rate limits and CORS.
                  </li>
                  <li>
                    Telegram automation & file hosting bots — Python (python-telegram-bot), Firebase + TinyURL integrations, referral system.
                  </li>
                  <li>
                    Quiz web app (hackathon) using Supabase: registration, timed papers, auto‑submit and scoring.
                  </li>
                  <li>
                    Crypto education series (Crypto 101): content creation, long-term curriculum planning, and community engagement.
                  </li>
                  <li>
                    Prototype blockchain work & tools: Web3.js-based projects, token design thinking and small chain experiments (BunkNet).
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.35 }}
            className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Selected Projects & Highlights</h2>
            <div className="mt-3">
              <div className="flex flex-wrap gap-2 mb-4">
                {tags.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTag(t)}
                    className={clsx(
                      "px-3 py-1.5 rounded-full text-sm border",
                      activeTag === t
                        ? "bg-sky-600 text-white border-sky-600"
                        : "bg-white dark:bg-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800/80",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-700 dark:text-zinc-300">
                {filtered.map((p) => (
                  <div key={p.title} className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-800">
                    <div className="text-sm text-slate-500 dark:text-zinc-400">{p.tag}</div>
                    <div className="font-medium">{p.title}</div>
                    <div className="text-sm mt-1">{p.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.35 }}
            className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">What I Bring to Avici (Product Support)</h2>
            <ul className="mt-3 list-disc list-inside text-slate-700 dark:text-zinc-300">
              <li>
                Product empathy — I’ve worked directly with users at Mobiroller and on multiple community projects.
              </li>
              <li>
                Technical translation — able to reproduce issues, create clear bug reports, and validate fixes with engineering teams.
              </li>
              <li>
                Community moderation experience — active in crypto communities, onboarding users, and reducing churn through helpful content.
              </li>
              <li>
                Fast learner — comfortable across web, mobile, backend and Web3 stacks to help users across product areas.
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href="#contact" className="px-4 py-2 bg-sky-600 text-white rounded-xl shadow">
                Message Me
              </a>
              <a href="/resume.pdf" className="px-4 py-2 border rounded-xl">
                Download PDF
              </a>
            </div>
          </motion.section>

          <motion.section
            id="contact"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.35 }}
            className="bg-white dark:bg-zinc-900 rounded-2xl shadow-md p-6"
          >
            <h2 className="text-xl font-semibold">Contact</h2>
            <ContactForm />
          </motion.section>

          <footer className="text-center text-xs text-slate-500 dark:text-zinc-500">
            Built with ❤️ • Next.js + Tailwind + Framer Motion
          </footer>
        </main>
      </div>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", message: "" });

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: "loading", message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to submit");
      setStatus({ state: "success", message: "Thanks! I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ state: "error", message: err.message || "Something went wrong." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="text-sm text-slate-600 dark:text-zinc-300">Name</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-sky-600"
            placeholder="Your name"
            aria-label="Name"
          />
        </div>
        <div>
          <label className="text-sm text-slate-600 dark:text-zinc-300">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-sky-600"
            placeholder="you@example.com"
            aria-label="Email"
          />
        </div>
      </div>
      <div>
        <label className="text-sm text-slate-600 dark:text-zinc-300">Message</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 outline-none focus:ring-2 focus:ring-sky-600"
          placeholder="How can I help?"
          aria-label="Message"
        />
      </div>
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={status.state === "loading"}
          className="px-4 py-2 bg-sky-600 text-white rounded-xl shadow disabled:opacity-60"
        >
          {status.state === "loading" ? "Sending..." : "Send Message"}
        </button>
        {status.state !== "idle" && (
          <p
            className={clsx(
              "text-sm",
              status.state === "success" && "text-emerald-600",
              status.state === "error" && "text-rose-600",
            )}
          >
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
