import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  ChevronRight, 
  Send, 
  X,
  ExternalLink,
  ArrowUpRight,
  MapPin,
  BriefcaseBusiness,
  GitBranch,
  Mail,
  Code2
} from 'lucide-react';

import CursorDot from './CursorDot';
import OpeningPreloader from './OpeningPreloader';
import ProjectPreview from './ProjectPreview';
import profilePhoto1 from './assets/profile_1.jpg';
import profilePhoto2 from './assets/profile_2.jpg';
import profilePhoto3 from './assets/profile_3.jpg';
import profilePhoto4 from './assets/profile_4.jpg';
import profilePhoto5 from './assets/profile_5.jpg';
import fireguard1 from './assets/fireguard_1.jpg';
import fireguard2 from './assets/fireguard_2.jpg';
import fireguard3 from './assets/fireguard_3.jpg';
import stockroomPreview from './assets/stockroom_preview.jpg';
import aegisshieldPreview from './assets/aegisshield_preview.jpg';

const profilePhotos = [profilePhoto1, profilePhoto2, profilePhoto3, profilePhoto4, profilePhoto5];

const currentYear = new Date().getFullYear();

export default function App() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [photoIndex, setPhotoIndex] = useState(0);

  // Rotate the hero profile photo every second
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => {
      setPhotoIndex((i) => (i + 1) % profilePhotos.length);
    }, 2500);
    return () => clearInterval(id);
  }, []);


  // Scroll-reveal, progress bar, and cursor spotlight on cards
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll('main > section');
    targets.forEach((el, i) => { if (i > 0) el.classList.add('reveal'); });
    let io;
    if (!reduce && 'IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('reveal-in'); io.unobserve(en.target); } });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
      targets.forEach((el) => io.observe(el));
    } else {
      targets.forEach((el) => el.classList.add('reveal-in'));
    }

    const bar = document.getElementById('scroll-progress');
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
        if (bar) bar.style.transform = `scaleX(${p})`;
      });
    };
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointermove', onMove, { passive: true });
    onScroll();
    return () => {
      if (io) io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onMove);
    };
  }, []);

  const email = "hemantpranjaldev@gmail.com";
  const linkedinUrl = "https://www.linkedin.com/in/hemantpranjal/";
  const githubUrl = "https://github.com/hemantpranjal007";

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSending) return;
    setFormSent(false);
    setFormError('');
    setIsSending(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'cebe0ebb-ff7c-451e-be24-5a2ba457751b',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      if (response.status !== 200) {
        throw new Error(`Web3Forms returned status ${response.status}`);
      }

      setFormData({ name: '', email: '', message: '' });
      setFormSent(true);
    } catch (error) {
      console.error('Failed to send contact form:', error);
      setFormError('Unable to send your message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const projects = [
    {
      id: "fireguard",
      title: "FireGuard AI",
      category: "AI & ML",
      badge: "ElectroHack 4.0",
      shortDesc: "Real-time computer vision fire & smoke detection pipeline using YOLO11 & FastAPI.",
      overview: "An automated hazards monitoring pipeline developed during the 24-hour national-level ElectroHack 4.0 hackathon at KSIT. Processes live camera feeds to detect fire and smoke hazards.",
      role: "Computer Vision & Backend Developer",
      tech: ["Python", "YOLO11", "PyTorch", "OpenCV", "FastAPI", "JavaScript"],
      contributions: [
        "Curated and labeled custom dataset containing ~190 frames for fire and smoke.",
        "Executed GPU-accelerated transfer learning and fine-tuning for lightweight inference.",
        "Constructed FastAPI endpoints handling image ingestion and returning bounding box predictions.",
        "Built dynamic dashboard connecting video feeds to backend detection endpoints."
      ],
      previewImages: [fireguard1, fireguard2, fireguard3],
      demoUrl: null
    },
    {
      id: "aegisshield",
      title: "AegisShield AI",
      category: "AI & ML",
      badge: "SAP Hackfest 2026",
      shortDesc: "AI-assisted supply-chain disruption recovery decision-support platform.",
      overview: "Designed to help enterprise leaders evaluate supply-chain disruptions by integrating risks, dependencies, and regulatory compliance into a multi-variable comparison framework.",
      role: "UI/UX Designer & Frontend Developer (M2)",
      tech: ["React", "JavaScript", "SAP UI5", "SAP Fiori", "HTML/CSS"],
      contributions: [
        "Architected clean React-based frontend modules with enterprise design principles.",
        "Built modular UI components inspired by SAP Fiori design patterns.",
        "Implemented interactive evaluation stubs and frontend data mapping.",
        "Contributed to the pitch deck and live demo; team qualified as a finalist at the SAP Hackfest Grand Finale."
      ],
      previewImages: [aegisshieldPreview],
      demoUrl: null
    },
    {
      id: "stockroom",
      title: "Stockroom — Inventory, Billing & Sales Analytics",
      category: "Full-Stack",
      badge: "75+ Tests Passing",
      shortDesc: "A full-stack, multi-tenant inventory and billing system for small shops and clubs.",
      overview: "Stockroom lets a small shop manage its entire sales workflow \u2014 product catalog, point-of-sale billing, PDF invoicing, and revenue analytics \u2014 in one app. Each shop gets its own isolated, private workspace, with role-based access for admins and staff.",
      role: "Full-Stack Developer",
      tech: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "JWT", "Docker"],
      contributions: [
        "Built inventory management (CRUD, search, category filters, low-stock alerts) with a full audit ledger of every stock change.",
        "Engineered concurrency-safe checkout: stock decrements use UPDATE ... WHERE stock >= ? inside a transaction, making overselling structurally impossible under concurrent requests.",
        "Built race-free invoice numbering with a per-shop sequence row locked via SELECT ... FOR UPDATE, verified by an automated test firing concurrent checkouts; product locks are acquired in sorted order to prevent deadlocks across overlapping carts.",
        "Implemented idempotent sales (client-generated idempotency key), tenant-scoped login disambiguation for username collisions across shops, and multi-tenancy with invite-code staff onboarding and server-enforced role-based access.",
        "Wrote 75+ tests (Vitest, Supertest) covering auth, RBAC, checkout atomicity, idempotency, concurrency, and tenant isolation; deployed via Docker on Render with Neon serverless Postgres and GitHub Actions CI."
      ],
      previewImages: [stockroomPreview],
      demoUrl: "https://stockroom-inventory-system.onrender.com/"
    },
    {
      id: "starpitch",
      title: "StarPitch 4.0",
      category: "Web Platforms",
      badge: "E-Cell SMVIT · 2026",
      shortDesc: "Official web platform for E-Cell SMVIT's flagship pitch competition, built and deployed to production.",
      overview: "The official event platform for StarPitch 4.0, E-Cell SMVIT's flagship pitch competition. Built with a mobile-first, responsive layout to carry real event traffic — competition details, timelines, and participant onboarding — rather than a hackathon prototype.",
      role: "Frontend Developer",
      tech: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Vite"],
      contributions: [
        "Built and deployed the official web platform for E-Cell SMVIT's flagship pitch competition with responsive, mobile-first layouts.",
        "Engineered modular, reusable React components for event timelines, competition details, and participant onboarding."
      ],
      demoUrl: "https://star-pitch-4-0.vercel.app/"
    },
    {
      id: "ecell-auth",
      title: "E-Cell Authentication & Member Portal",
      category: "Web Platforms",
      badge: "E-Cell SMVIT · 2026",
      shortDesc: "Production login and registration portal with Google OAuth, built for E-Cell SMVIT's member onboarding.",
      overview: "A responsive login and registration web application for E-Cell SMVIT, integrating Google OAuth so members and participants can onboard without a manual review step.",
      role: "Frontend Developer",
      tech: ["React.js", "JavaScript (ES6+)", "Google OAuth", "Tailwind CSS"],
      contributions: [
        "Developed a responsive login and registration web application integrating Google OAuth authentication flows.",
        "Implemented structured client-side form handling, clean component state management, and smooth navigation for user onboarding."
      ],
      demoUrl: "https://ecell-executive-task.vercel.app/#home"
    },
  ];

  const filteredProjects = (
    activeTab === 'All' ? projects : projects.filter(p => p.category === activeTab)
  ).slice().sort((a, b) => (b.demoUrl ? 1 : 0) - (a.demoUrl ? 1 : 0));
  const projectCategories = [
    'All',
    ...new Set(projects.map(project => project.category).filter(category => category !== 'AI & ML')),
  ];

  const skillsData = [
    {
      category: "Core Languages",
      skills: ["Python", "C/C++", "SQL"]
    },
    {
      category: "Frontend Development",
      skills: ["JavaScript (ES6+)", "React.js", "Tailwind CSS", "Vite", "HTML5 & CSS3", "SAP Fiori & UI5"]
    },
    {
      category: "Backend & Systems",
      skills: ["Python Scripting", "Git & GitHub"]
    },
    {
      category: "Data & Enterprise",
      skills: ["Power BI", "Tableau", "Data Modeling", "Excel"]
    }
  ];

  const certifications = [
    { title: "Frontend Developer (React)", issuer: "HackerRank", link: "https://www.hackerrank.com/certificates/c12039af0ed3" },
    { title: "wHACKiest 2026 \u2013 National Hackathon", issuer: "CodeRIT" },
    { title: "Innovation And Design Thinking", issuer: "Reap Benefit" },
    { title: "Business Analysis", issuer: "HCL GUVI", link: "https://www.guvi.in/share-certificate/72U1Qb7K409Z983O97" },
    { title: "Career Essentials in Generative AI", issuer: "Microsoft", link: "https://www.linkedin.com/learning/certificates/586bfe0536bc2aaacb7a38e0b8559994174ff9a42d4567c6b7a3e687cab2140e" },
    { title: "Microsoft 365 Copilot for Work", issuer: "LinkedIn Learning Community", link: "https://www.linkedin.com/learning/certificates/de2e4bfc1aad4d3cf31b5b7da643792f2f611e1190276e6538f72a2fa6d06501" },
    { title: "Deloitte Australia - Data Analytics Job Simulation", issuer: "Forage", link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_695e2fb5487d6ae0f5c89ad2_1767811670257_completion_certificate.pdf" },
  ];

  const milestones = [
    {
      label: "Leadership",
      role: "Technical Executive",
      org: "E-CELL SMVIT",
      date: "Oct 2026 - Present",
      desc: "Leading web platform architecture and technical operations for campus entrepreneurship initiatives, including event platforms like StarPitch 4.0 using React and modern frontend tooling.",
      tags: ["Leadership", "React", "Campus"]
    },
    {
      label: "Hackathon",
      role: "Research Engine Architect (Team Communist Party of Coders)",
      org: "wHACKiest 2026 - RIT National Hackathon",
      date: "Dec 2026",
      desc: "Designed the research engine for DICE, a voice-first desktop research assistant: source discovery, sequential Playwright browsing, content extraction, and evidence and citation tracking. Stack: Python, FastAPI, Tauri 2, React, ElevenLabs.",
      tags: ["Hackathon", "Python", "FastAPI", "Tauri"]
    },
    {
      label: "Hackathon",
      role: "Finalist (Team AegisShield AI)",
      org: "SAP Hackathon Grand Finale",
      date: "2026",
      desc: "Built the frontend architecture and UI5-inspired design patterns for an AI-assisted supply chain resilience tool, qualifying for the grand finale.",
      tags: ["Finalist", "React", "SAP UI5"]
    },
    {
      label: "Hackathon",
      role: "Project Developer (FireGuard AI)",
      org: "ElectroHack 4.0 (KSIT Bengaluru)",
      date: "Sept 2026",
      desc: "Built and deployed a YOLO11 computer vision detection pipeline for automated smoke and fire identification in a 24-hour national hackathon.",
      tags: ["Hackathon", "YOLO11", "OpenCV"]
    },
    {
      label: "Competition",
      role: "Top 8 Bangalore Finalist",
      org: "Blueprint 6.0 - eDC IIT Delhi",
      date: "2026",
      desc: "Recognized among the Top 8 startup teams in Bangalore under the DeepTech & AI track during offline jury pitching rounds.",
      tags: ["Top 8", "DeepTech", "Pitch"]
    }
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-[#FAFAFA] selection:bg-white/30 selection:text-white">
      <OpeningPreloader year={currentYear} />
      <CursorDot />
      <div id="scroll-progress" aria-hidden="true" className="fixed top-0 left-0 right-0 h-0.5 z-50 origin-left scale-x-0 bg-linear-to-r from-white to-[#B0B0B0]" />
      
      {/* Single soft hero glow — the one background treatment on this page */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-225 overflow-hidden pointer-events-none z-0">
        <div className="hero-glow absolute -top-48 left-1/2 w-275 h-155 -translate-x-1/2 rounded-full" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-linear-to-b from-transparent to-[#080808]" />
      </div>

      {/* NAVBAR — floating monochrome pill */}
      <header className="sticky top-0 z-40 pt-4 px-4 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto max-w-5xl mx-auto h-14 pl-5 pr-2 rounded-full bg-[#111111]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.65)] flex items-center justify-between gap-4">

          {/* Minimal Wordmark */}
          <a href="#" className="font-extrabold text-base tracking-tight text-white hover:opacity-90 transition-opacity shrink-0">
            Hemant<span className="text-[#737373]">.</span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-xs font-medium text-[#A3A3A3]">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#certifications" className="hover:text-white transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>

          {/* Action Pills */}
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href="/Hemant%20Pranjal%20%E2%80%94%20Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#D4D4D4] hover:text-white hover:bg-white/5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#A3A3A3]" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full btn-accent text-xs font-bold transition-all"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-12 pb-28 space-y-32">

        {/* HERO SECTION */}
        <section className="pt-4 md:pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Heading & Description */}
          <div className="lg:col-span-7 space-y-6">

            {/* Eyebrow / availability badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111111] border border-[#262626] text-[11px] font-mono text-[#D4D4D4]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-white/60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              Available for internships &middot; Open to work
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Building ideas into <br />
              <span className="text-gradient-hero">practical solutions.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg text-[#A3A3A3] leading-relaxed max-w-xl">
              I'm a Computer Science student at <strong className="text-white font-semibold">Sir MVIT Bangalore</strong> focused on full-stack web engineering, computer vision, and real-world AI applications.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a 
                href="#projects" 
                className="px-6 py-3 rounded-lg btn-accent text-xs font-bold transition-all flex items-center gap-2 "
              >
                <span>View Projects</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <a 
                href="#contact" 
                className="px-6 py-3 rounded-lg bg-[#111111] border border-[#262626] text-xs font-semibold text-white hover:border-white/30 transition-colors hover-lift"
              >
                Get in Touch
              </a>
            </div>

            {/* Social & Meta Line */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-[#A3A3A3]">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FAFAFA]" />
                <span>Bangalore, India</span>
              </div>
              <span className="text-[#262626]">|</span>
              <a 
                href={linkedinUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <BriefcaseBusiness className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a 
                href={githubUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=hemantpranjaldev@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email</span>
              </a>
            </div>

            {/* Scroll cue */}
            <a href="#about" aria-label="Scroll to About section" className="hidden sm:inline-flex items-center gap-2 pt-10 text-[11px] font-mono text-[#737373] hover:text-white transition-colors group">
              <span className="w-8 h-8 rounded-full border border-[#262626] flex items-center justify-center group-hover:border-white/30 transition-colors animate-bounce-slow">
                <ChevronRight className="w-3.5 h-3.5 rotate-90" />
              </span>
              <span className="uppercase tracking-widest">Scroll</span>
            </a>

          </div>

          {/* Right Column: Visual Artifact Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-px bg-linear-to-br from-white/25 via-white/5 to-transparent">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-white/5 aspect-4/5">

                {/* Photo */}
                <div className="absolute inset-0 bg-[#0A0A0A]" />
                {profilePhotos.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Hemant Pranjal"
                    className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-700 ease-in-out ${
                      i === photoIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-[#080808]/15" />

                {/* Top overlay tags */}
                <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 py-3 text-[10px] font-mono tracking-wider text-[#A3A3A3] bg-linear-to-b from-[#0A0A0A]/90 to-transparent">
                  <span>FIG. 01 &middot; DEV_PROFILE</span>
                  <span className="flex items-center gap-1.5 text-[#D4D4D4]">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping-slow" />
                    LIVE // OPEN_TO_WORK
                  </span>
                </div>

                {/* Bottom overlay info bar */}
                <div className="absolute bottom-0 inset-x-0 p-5 bg-linear-to-t from-[#080808] via-[#080808]/90 to-transparent">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 bg-white rounded-sm" />
                    <span className="text-[11px] font-mono tracking-wider text-[#D4D4D4]">HEMANT PRANJAL</span>
                    <div className="flex items-center gap-1 ml-auto">
                      {profilePhotos.map((_, i) => (
                        <span
                          key={i}
                          className={`h-1 rounded-full transition-all duration-500 ${
                            i === photoIndex ? 'w-4 bg-white' : 'w-1 bg-[#404040]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-2xl font-extrabold text-white leading-tight">
                    Data Analyst &amp;<br />Full-Stack Developer
                  </h3>
                  <p className="text-xs text-[#A3A3A3] mt-1.5">Bangalore, India &middot; Remote-friendly</p>
                </div>

              </div>
            </div>

            {/* Footer meta row (outside the card, mirrors a terminal-style status line) */}
            <div className="flex items-center justify-between mt-3 px-1 text-[11px] font-mono text-[#737373]">
              <span>Role: Full-Stack / AI-ML</span>
              <span>Stack: Python &middot; React &middot; FastAPI</span>
            </div>
          </div>

          {/* Quick-stat strip spanning the full hero width */}
          <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-2 border-t border-[#1C1C1C]">
            {[
              { label: "Architecture", value: "Full-Stack", caption: "React \u00b7 Node \u00b7 FastAPI" },
              { label: "Core", value: "B.E. CSE", caption: "Sir MVIT (8.13 CGPA)" },
              { label: "Shipped", value: "5+ Projects", caption: "Web, CV & AI" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-[#0B0B0B] border border-[#262626] p-5 hover:border-white/30 transition-colors hover-lift">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#737373]">{stat.label}</span>
                <div className="text-xl font-bold text-white mt-2">{stat.value}</div>
                <div className="text-xs text-[#A3A3A3] mt-1">{stat.caption}</div>
              </div>
            ))}
          </div>

        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="space-y-6 pt-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-[#737373]">01.</span>
            <h2 className="text-xl font-bold tracking-tight text-white">About Me</h2>
            <div className="h-px bg-linear-to-r from-white/15 to-transparent flex-1 max-w-xs" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4 text-sm leading-relaxed text-[#A3A3A3]">
              <p>
                I'm a 2nd-year Computer Science student at <strong className="text-white">Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bangalore</strong>, carrying an <strong className="text-[#FAFAFA]">8.13 CGPA</strong>. Most of what I know, I learned shipping working code under a hackathon clock rather than in a classroom.
              </p>
              <p>
                That's meant fine-tuning <strong className="text-white">YOLO11 computer vision pipelines</strong> on a hand-labeled 190-frame dataset for real-time fire detection, building <strong className="text-white">SAP Fiori-style enterprise interfaces</strong> in React for a supply-chain tool, and architecting the <strong className="text-white">source-discovery and browser-automation engine</strong> for a voice-first AI research assistant.
              </p>
              <p>
                As a Technical Executive at <strong className="text-white">E-CELL SMVIT</strong>, I actively build web applications, explore new libraries, and develop digital infrastructure for entrepreneurship initiatives.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3 pt-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#525252] block">Highlights</span>
              <ul className="space-y-2.5 text-xs text-[#A3A3A3]">
                <li className="flex items-start gap-2">
                  <span className="text-[#525252]">—</span>
                  <span>Technical Executive @ E-Cell SMVIT</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#525252]">—</span>
                  <span>Research Engine Architect (DICE) @ wHACKiest 2026</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#525252]">—</span>
                  <span>Finalist @ SAP Hackfest Grand Finale 2026</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#525252]">—</span>
                  <span>Top 8 Bangalore Finalist @ IIT Delhi Blueprint 6.0</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#525252]">—</span>
                  <span>YOLO11 Smoke & Fire Detection @ ElectroHack 4.0</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#737373]">
                <span className="w-6 h-px bg-[#525252]" />
                <span>// PORTFOLIO WORK</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] text-white leading-tight">
                Featured Engineering <span className="text-[#737373]">Projects</span>
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="inline-flex self-start lg:self-auto p-1 rounded-full bg-[#0C0C0C] border border-white/10 text-xs">
              {projectCategories.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full transition-all font-medium ${
                    activeTab === tab
                      ? 'btn-accent font-bold'
                      : 'text-[#A3A3A3] hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProjects.map((project, index) => {
              const projectNumber = String(index + 1).padStart(2, '0');
              return (
                <article
                  key={project.id}
                  className="group rounded-2xl bg-[#0C0C0C] border border-white/[0.08] hover:border-white/25 transition-all duration-300 flex flex-col justify-between spot overflow-hidden shadow-[0_16px_40px_-24px_rgba(0,0,0,0.85)]"
                >
                  <div>
                    {/* Compact top bar: // PROJECT 0X + category pill */}
                    <div className="px-5 pt-4 pb-3 flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B]">
                        // PROJECT {projectNumber}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#141414] border border-white/10 text-[10px] font-medium text-[#E5E5E5]">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/80" />
                        <span>{project.category}</span>
                      </span>
                    </div>

                    {/* Compact live URL / tailored preview window */}
                    <ProjectPreview project={project} />

                    {/* Compact title, description & stack pills */}
                    <div className="px-5 pt-4 pb-4 space-y-3">
                      <div className="space-y-1.5">
                        <h3 className="text-[17px] font-extrabold tracking-tight text-white leading-snug line-clamp-1">
                          {project.title}
                        </h3>
                        <p className="text-xs text-[#A3A3A3] leading-relaxed line-clamp-2 min-h-[2.25rem]">
                          {project.shortDesc}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 4).map((t, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded-md bg-[#141414] border border-white/[0.07] text-[10px] font-mono text-[#CCCCCC]"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2 py-0.5 rounded-md bg-[#141414] border border-white/[0.07] text-[10px] font-mono text-[#737373]">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Compact bottom hairline action bar */}
                  <div className="mx-5 py-3.5 border-t border-white/[0.08] flex items-center justify-between gap-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white hover:text-[#D4D4D4] transition-colors"
                    >
                      <span>Case Study</span>
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8A8A8A] hover:text-white transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-[#525252] truncate">
                        {project.badge}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#737373]">
              <span className="w-6 h-px bg-[#525252]" />
              <span>// TECH STACK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] text-white leading-tight">
              Technical <span className="text-[#737373]">Competencies</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {skillsData.map((group, idx) => {
              const domainNumber = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={group.category}
                  className="group p-6 rounded-2xl bg-[#0C0C0C] border border-white/[0.08] hover:border-white/25 transition-all duration-300 spot space-y-5 shadow-[0_16px_40px_-24px_rgba(0,0,0,0.85)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#6B6B6B]">
                      // DOMAIN {domainNumber}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#141414] border border-white/10 text-[10px] font-mono text-[#A3A3A3]">
                      {group.skills.length} skills
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 text-base font-extrabold tracking-tight text-white">
                    <Code2 className="w-4 h-4 text-[#A3A3A3] group-hover:text-white transition-colors" />
                    <span>{group.category}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1.5 rounded-lg bg-[#141414] border border-white/[0.07] text-xs font-mono text-[#D4D4D4] hover:text-white hover:border-white/30 transition-colors hover-lift"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* EXPERIENCE TIMELINE */}
        <section id="experience" className="space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#737373]">
              <span className="w-6 h-px bg-[#525252]" />
              <span>// TRACK RECORD</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] text-white leading-tight">
              Experience &amp; <span className="text-[#737373]">Milestones</span>
            </h2>
          </div>

          <div className="rounded-2xl bg-[#0C0C0C] border border-white/[0.08] divide-y divide-white/[0.07] overflow-hidden shadow-[0_16px_40px_-24px_rgba(0,0,0,0.85)]">
            {milestones.map((item, idx) => {
              const entryNumber = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={`${item.org}-${idx}`}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 px-6 py-6 group hover:bg-white/[0.02] transition-colors"
                >
                  {/* Meta column */}
                  <div className="sm:col-span-3 flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#525252]">
                        // {entryNumber}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#141414] border border-white/10 text-[10px] font-mono uppercase tracking-wider text-[#D4D4D4]">
                        <span className="w-1 h-1 rounded-full bg-white/75" />
                        <span>{item.label}</span>
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-[#6B6B6B]">{item.date}</span>
                  </div>

                  {/* Content column */}
                  <div className="sm:col-span-9 space-y-2.5">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-extrabold text-[15px] tracking-tight text-white">{item.role}</span>
                      <span className="text-[#8A8A8A] text-xs font-mono">@ {item.org}</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#A3A3A3] leading-relaxed max-w-2xl">
                      {item.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-0.5 rounded-md bg-[#141414] border border-white/[0.07] text-[10px] font-mono text-[#CCCCCC] group-hover:border-white/15 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#737373]">05.</span>
              <h2 className="text-xl font-bold tracking-tight text-white">Professional Certifications</h2>
              <div className="h-px bg-linear-to-r from-white/15 to-transparent flex-1 max-w-xs" />
            </div>
            <span className="font-mono text-xs text-[#737373]">{certifications.length} Credentials</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certifications.map((c, i) => (
              c.link ? (
                <a
                  key={i}
                  href={c.link}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl bg-[#0B0B0B] border border-[#262626] p-4 hover:border-white/30 transition-colors hover-lift"
                >
                  <div>
                    <div className="font-semibold text-sm text-white">{c.title}</div>
                    <div className="text-xs text-[#737373] font-mono mt-0.5">{c.issuer}</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#737373] shrink-0" />
                </a>
              ) : (
              <div key={i} className="flex items-center justify-between gap-3 rounded-xl bg-[#0B0B0B] border border-[#262626] p-4 hover:border-white/30 transition-colors hover-lift">
                <div>
                  <div className="font-semibold text-sm text-white">{c.title}</div>
                  <div className="text-xs text-[#737373] font-mono mt-0.5">{c.issuer}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#737373] shrink-0" />
              </div>
              )
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="relative border-t border-[#181818] pt-20 sm:pt-28">
          {/* Full-bleed outlined background watermark with soft vertical fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden absolute top-6 sm:top-10 left-1/2 -translate-x-1/2 w-screen flex justify-center z-0"
          >
            <span className="contact-watermark font-black uppercase tracking-[-0.03em] leading-[0.85] text-[clamp(5.2rem,20vw,18rem)] whitespace-nowrap">
              CONTACT
            </span>
          </div>

          <div className="relative z-10 space-y-12 sm:space-y-16">
            {/* Editorial heading */}
            <div className="space-y-4 pt-4 sm:pt-8">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#737373]">
                <span className="w-6 h-px bg-[#525252]" />
                <span>// GET IN TOUCH</span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-[4rem] font-black tracking-[-0.035em] leading-[1.04] text-white">
                Let's build something <span className="text-[#737373]">together.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Copy + Hairline Contact Links */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
                <p className="text-sm text-[#A3A3A3] leading-relaxed max-w-sm">
                  Have a role, a project, or an idea? Available for full-stack, computer-vision, and data-analytics internships and hackathon builds.
                </p>

                <div className="divide-y divide-[#1C1C1C] border-t border-b border-[#1C1C1C]">
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=hemantpranjaldev@gmail.com"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 text-xs transition-colors"
                  >
                    <span className="font-mono uppercase tracking-wider text-[#737373] group-hover:text-[#A3A3A3]">Email</span>
                    <span className="flex items-center gap-1.5 font-medium text-white group-hover:text-[#D4D4D4] truncate">
                      <span className="truncate">{email}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#737373] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </a>

                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 text-xs transition-colors"
                  >
                    <span className="font-mono uppercase tracking-wider text-[#737373] group-hover:text-[#A3A3A3]">GitHub</span>
                    <span className="flex items-center gap-1.5 font-medium text-white group-hover:text-[#D4D4D4]">
                      <span>github.com/hemantpranjal007</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#737373] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </a>

                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 text-xs transition-colors"
                  >
                    <span className="font-mono uppercase tracking-wider text-[#737373] group-hover:text-[#A3A3A3]">LinkedIn</span>
                    <span className="flex items-center gap-1.5 font-medium text-white group-hover:text-[#D4D4D4]">
                      <span>linkedin.com/in/hemantpranjal</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#737373] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </a>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-mono text-[#636363]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Typically replies within 24 hours &middot; IST (UTC+5:30)</span>
                </div>
              </div>

              {/* Right Column: Elevated Clean Direct Form (Web3Forms) */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleFormSubmit}
                  className="p-6 sm:p-8 rounded-2xl bg-[#0C0C0C] border border-white/[0.08] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] text-xs text-white placeholder:text-[#4A4A4A] focus:outline-none focus:border-white/35 focus:bg-[#101010] transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] text-xs text-white placeholder:text-[#4A4A4A] focus:outline-none focus:border-white/35 focus:bg-[#101010] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-message" className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#737373]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell me about the role, project, or idea"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-[#222222] text-xs text-white placeholder:text-[#4A4A4A] focus:outline-none focus:border-white/35 focus:bg-[#101010] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 rounded-full btn-accent text-xs font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSending ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send message</span>
                        <Send className="w-3.5 h-3.5 text-[#080808]" />
                      </>
                    )}
                  </button>

                  {formSent && (
                    <p role="status" className="text-xs font-mono text-emerald-400">
                      Message sent successfully. I'll get back to you soon.
                    </p>
                  )}
                  {formError && (
                    <p role="alert" className="text-xs font-mono text-red-400">
                      {formError}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* EDITORIAL FOOTER */}
      <footer className="relative border-t border-[#1A1A1A] bg-[#080808] pt-16 sm:pt-20 pb-8 overflow-hidden">
        {/* Subtle bottom-up ambient sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.05),transparent_70%)]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Metadata strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#525252]">// ROLE</div>
              <div className="font-medium text-white">Full-Stack &amp; AI-ML</div>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#525252]">// STATUS</div>
              <div className="flex items-center gap-2 font-medium text-white">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)] animate-pulse" />
                <span>Open to opportunities</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#525252]">// NAVIGATION</div>
              <a href="#projects" className="inline-flex items-center gap-1 font-medium text-white hover:text-[#A3A3A3] transition-colors">
                <span>View work</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#525252]">// REGION</div>
              <div className="font-medium text-white">Bengaluru, India</div>
            </div>
          </div>
        </div>

        {/* Undistorted full-width display wordmark */}
        <div className="relative z-10 w-full px-4 sm:px-6 mt-14 sm:mt-20">
          <div aria-hidden="true" className="select-none text-center overflow-hidden">
            <div className="footer-wordmark font-black uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(2.2rem,9.8vw,9.2rem)] whitespace-nowrap">
              HEMANT PRANJAL
            </div>
          </div>

          <div className="max-w-6xl mx-auto mt-6 pt-5 border-t border-[#161616] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#636363]">
            <span>&copy; {currentYear} HEMANT PRANJAL</span>
            <span>BUILT WITH REACT &middot; TAILWIND CSS</span>
          </div>
        </div>
      </footer>

      {/* CASE STUDY MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="max-w-2xl w-full rounded-2xl bg-[#0B0B0B] border border-[#262626] p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-[#A3A3A3] hover:text-white hover:bg-[#262626]/60"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="font-mono text-xs text-[#FAFAFA]">{selectedProject.badge}</span>
              <h3 className="text-xl font-bold text-white">{selectedProject.title}</h3>
              <p className="text-xs text-[#A3A3A3] font-mono">Role: {selectedProject.role}</p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">Overview</h4>
              <p className="text-xs text-[#A3A3A3] leading-relaxed">
                {selectedProject.overview}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">Key Contributions</h4>
              <ul className="space-y-2 text-xs text-[#A3A3A3]">
                {selectedProject.contributions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-[#FAFAFA] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">Technologies</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-[#080808] border border-[#262626] text-[11px] font-mono text-[#D4D4D4]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {selectedProject.demoUrl && (
              <div className="pt-2 border-t border-[#262626]">
                <a 
                  href={selectedProject.demoUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg btn-accent text-xs font-bold transition-all"
                >
                  <span>Open Live Application</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* RESUME VIEWER MODAL */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080808]/85 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="max-w-3xl w-full rounded-2xl bg-[#0B0B0B] border border-[#262626] p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsResumeOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full text-[#A3A3A3] hover:text-white hover:bg-[#262626]/60"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center justify-between border-b border-[#262626] pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Hemant Pranjal</h3>
                <p className="text-xs text-[#A3A3A3] font-mono">B.E. Computer Science & Engineering | Sir MVIT Bangalore (8.13 CGPA)</p>
              </div>
              <a 
                href="/Hemant%20Pranjal%20%E2%80%94%20Resume.pdf" 
                download
                className="px-4 py-1.5 rounded-lg btn-accent text-xs font-bold transition-all"
              >
                Download PDF
              </a>
            </div>

            <div className="space-y-4 text-xs text-[#A3A3A3] leading-relaxed">
              <div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wide font-mono mb-2">Technical Profile</h4>
                <p>Full-Stack Web Developer & AI/ML engineer focused on building production-ready web tools, real-time computer vision detection systems, and clean scalable interfaces.</p>
              </div>

              <div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wide font-mono mb-2">Key Highlights</h4>
                <ul className="list-disc pl-4 space-y-1">
                  <li><strong>Technical Executive</strong> at E-CELL SMVIT leading frontend digital infrastructure.</li>
                  <li><strong>SAP Hackfest Grand Finale 2026 (Finalist):</strong> Built AegisShield AI supply-chain decision platform using React & SAP UI5 patterns.</li>
                  <li><strong>ElectroHack 4.0:</strong> Implemented real-time smoke & fire detection using YOLO11 and FastAPI.</li>
                  <li><strong>IIT Delhi Blueprint 6.0:</strong> Shortlisted in Top 8 teams in Bangalore (DeepTech & AI).</li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wide font-mono mb-2">Core Competencies</h4>
                <p>Python, React, JavaScript, SQL, Tableau, Power BI, Git & GitHub.</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}