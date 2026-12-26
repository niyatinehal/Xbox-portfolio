import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Star, ChevronRight, Sparkles, Lock } from 'lucide-react';

const projects = [
  {
    title: 'Worli Cottage',
    subtitle: 'Booking and check-in for a working farm stay',
    description:
      'A public site, online guest check-in and host dashboard for a farm stay near Bangalore. It checks Airbnb calendars before taking a booking, so two guests cannot take the same dates, and tells the host about each booking on Discord.',
    tags: ['React', 'TypeScript', 'Supabase', 'Playwright'],
    link: 'https://www.worlicottage.com',
    githubLink: 'https://github.com/niyatinehal/worli_cottages_checkin_portal',
    gradient: 'from-stone-800 via-orange-950 to-stone-900',
    accentColor: 'bg-orange-400',
    rating: 5,
    preview: '/previews/worli-cottage.webp',
    video: '',
    trailer: '',
    trailerDuration: 0,
    trailerNote: '',
    category: 'Client product',
    status: 'Live',
    previewType: 'app',
    linkLabel: 'Live Site',
    linkKind: 'live',
    featured: false,
  },
  {
    title: 'xray',
    subtitle: 'Turn a codebase into a live 3D system',
    description:
      'A Claude Code skill for developers that turns a codebase into a 3D model of the running system, in one offline page. You can follow a request hop by hop, add traffic until a queue backs up, or take an outside service down. Every block and pipe points to the file and line it came from.',
    tags: ['Claude Code', 'Node.js', 'Three.js', 'Playwright'],
    link: '',
    githubLink: 'https://github.com/niyatinehal/xray',
    gradient: 'from-slate-700 via-slate-800 to-zinc-900',
    accentColor: 'bg-slate-400',
    rating: 5,
    preview: '/previews/xray.webp',
    video: '',
    trailer: '',
    trailerDuration: 0,
    trailerNote: '',
    category: 'Developer tool',
    status: 'Open source',
    previewType: 'app',
    linkLabel: 'View Code',
    linkKind: 'source',
    featured: false,
  },
  {
    title: 'Ascend',
    subtitle: 'Goals turned into a plan you can follow',
    description:
      'An Android app and home-screen widget for people who want to turn goals into a daily plan. You describe your goals, and AI drafts milestones, a weekly routine and a first week of tasks for you to review. Plain Kotlin code checks each draft for bad dates, duplicates, circular dependencies and overloaded days before you accept it.',
    tags: ['Kotlin', 'Jetpack Compose', 'Room', 'Jetpack Glance', 'Cloudflare Workers'],
    link: 'https://github.com/niyatinehal/Ascend/releases/latest',
    githubLink: 'https://github.com/niyatinehal/Ascend',
    gradient: 'from-amber-900 via-stone-900 to-zinc-900',
    accentColor: 'bg-amber-400',
    rating: 5,
    preview: '/previews/ascend.webp',
    video: '',
    trailer: '',
    trailerDuration: 0,
    trailerNote: 'Architecture model',
    category: 'Android app',
    status: 'Released',
    previewType: 'app',
    linkLabel: 'Get the APK',
    linkKind: 'release',
    featured: false,
  },
  {
    title: 'Novu x-ray',
    subtitle: 'A notification system you can watch run',
    description:
      'An interactive 3D model of the open-source Novu pipeline, built from its code. Follow one message through APIs, queues, workers and webhooks, add traffic or take a provider down. Building it turned up a usage-counting bug, reported with a tested fix.',
    tags: ['BullMQ', 'Webhooks', 'System Design', 'Open Source'],
    link: 'https://niyatinehal.github.io/novu-xray/',
    githubLink: 'https://github.com/niyatinehal/novu-xray',
    gradient: 'from-slate-800 via-indigo-950 to-slate-900',
    accentColor: 'bg-indigo-400',
    rating: 5,
    preview: '/previews/novu-xray.webp',
    video: '',
    trailer: '',
    trailerDuration: 0,
    trailerNote: '',
    category: 'Open source',
    status: 'Live',
    previewType: 'app',
    linkLabel: 'Live Site',
    linkKind: 'live',
    featured: false,
  },
  {
    title: 'Kindling',
    subtitle: 'Family wellness platform & brand experience',
    description:
      'One app the whole family opens together: weekly water, sleep, and workout rings, plus rule-based plans that adapt to injuries and conditions and explain what they left out and why. Meals are suggested from what is already in the kitchen, all wrapped in a calm, trust-building brand experience for families.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Prisma', 'Wellness Branding', 'Responsive UI'],
    link: 'https://wellness-platform-sigma.vercel.app',
    githubLink: 'https://github.com/niyatinehal/kindling',
    gradient: 'from-emerald-800 via-green-800 to-teal-900',
    accentColor: 'bg-emerald-500',
    rating: 5,
    preview: '/previews/kindling.png',
    video: '/videos/kindling.mp4',
    trailer: '',
    trailerDuration: 0,
    trailerNote: 'Screen recording',
    category: 'Wellness platform',
    status: 'Live',
    previewType: 'wellness',
    linkLabel: 'Live Site',
    linkKind: 'live',
    featured: false,
  },
  {
    title: 'Innverse',
    subtitle: 'Modern business website & brand story',
    description:
      'A premium marketing website designed to help a modern brand communicate its value clearly and convert interest into trust. The experience combines strong visual hierarchy, clean storytelling, and a polished web presence.',
    tags: ['Next.js', 'Tailwind CSS', 'Brand Design', 'Landing Pages', 'UI Systems'],
    link: 'https://www.innverse.in/',
    githubLink: '',
    gradient: 'from-[#08080a] via-[#141018] to-[#07161a]',
    accentColor: 'bg-[#ff3b3b]',
    rating: 5,
    preview: '/previews/innverse-hero.webp',
    video: '/videos/innverse-explode.mp4',
    trailer: '',
    trailerDuration: 0,
    trailerNote: 'Site video',
    category: 'Brand website',
    status: 'Featured',
    previewType: 'brand',
    linkLabel: 'Live Site',
    linkKind: 'live',
    featured: true,
  },
  {
    title: 'Creo — Collaborative Whiteboard',
    subtitle: 'Real-time distributed whiteboard',
    description:
      'A full-stack collaboration product with live whiteboard sync, shared editing flows, and a clean multi-team workspace experience. It was designed to feel smooth and dependable for remote product teams and workshop sessions.',
    tags: ['Next.js 15', 'TypeScript', 'WebSocket', 'PostgreSQL', 'Drizzle ORM', 'Turborepo'],
    link: 'https://creo-whiteboard.vercel.app',
    githubLink: 'https://github.com/niyatinehal/whiteboard',
    gradient: 'from-purple-700 via-blue-700 to-indigo-800',
    accentColor: 'bg-purple-500',
    rating: 5,
    preview: '/previews/creo.png',
    video: '',
    trailer: '',
    trailerDuration: 0,
    trailerNote: '',
    category: 'Product experience',
    status: 'Live',
    previewType: 'dashboard',
    linkLabel: 'Live Demo',
    linkKind: 'live',
    featured: false,
  },
  {
    title: 'Skillstreak (Roadmap City)',
    subtitle: 'Interview prep as a city you build',
    description:
      'An interview-prep roadmap reimagined as a city you build, task by task. Every task you tick constructs something permanent on the skyline, and cloud-synced progress means nothing you build is ever taken away — a bad week costs momentum, never the skyline.',
    tags: ['React', 'TypeScript', 'Vite', 'Supabase', 'Gamification', 'Progress Systems'],
    link: 'https://roadmap-city.vercel.app/',
    githubLink: '',
    gradient: 'from-cyan-600 via-sky-600 to-blue-800',
    accentColor: 'bg-cyan-500',
    rating: 5,
    preview: '/previews/roadmap-city.webp',
    video: '/videos/roadmap-city.mp4',
    trailer: '',
    trailerDuration: 0,
    trailerNote: 'Screen recording',
    category: 'Gamified learning',
    status: 'Live',
    previewType: 'city',
    linkLabel: 'Live Site',
    linkKind: 'live',
    featured: false,
  },
  {
    title: 'Coach Platform Template',
    subtitle: 'Course management & client portal',
    description:
      'A polished coaching ecosystem for course delivery, client onboarding, and progress tracking. Built to give service businesses and educators a premium member experience without custom development overhead.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React.js'],
    link: 'https://coach-platform-template.vercel.app',
    githubLink: '',
    gradient: 'from-emerald-700 via-teal-700 to-green-800',
    accentColor: 'bg-emerald-500',
    rating: 5,
    preview: '/previews/coach.png',
    video: '/videos/coach.mp4',
    trailer: '',
    trailerDuration: 0,
    trailerNote: 'Screen recording',
    category: 'Client portal',
    status: 'Live',
    previewType: 'app',
    linkLabel: 'Live Demo',
    linkKind: 'live',
    featured: false,
  },
  {
    title: 'DSA Tracker Gamified',
    subtitle: 'Gamified interview prep with 3D visuals',
    description:
      'A motivation-driven learning dashboard designed to make problem-solving feel engaging and measurable. It combines progress systems, challenge tracking, and interactive visuals to help users stay consistent with practice.',
    tags: ['React.js', 'TypeScript', 'Three.js', 'Redux'],
    link: 'https://dsa-tracker-gamified.vercel.app',
    githubLink: 'https://github.com/niyatinehal/DSA_tracker_gamified',
    gradient: 'from-orange-700 via-red-700 to-rose-800',
    accentColor: 'bg-orange-500',
    rating: 5,
    preview: '/previews/dsa-tracker.png',
    video: '/videos/dsa-tracker.mp4',
    trailer: '',
    trailerDuration: 0,
    trailerNote: 'Screen recording',
    category: 'Product concept',
    status: 'Live',
    previewType: 'analytics',
    linkLabel: 'Live Demo',
    linkKind: 'live',
    featured: false,
  },
  {
    title: 'YouTube Analysis Tool',
    subtitle: 'Channel analytics for content creators',
    description:
      'A dashboard for tracking performance trends, creator growth, and engagement quality through clear visual storytelling. It is designed for fast interpretation of what is working and where to optimize next.',
    tags: ['React.js', 'Node.js', 'TypeScript', 'Recharts'],
    link: 'https://cactro-youtube-analysis.vercel.app',
    githubLink: 'https://github.com/niyatinehal/cactro-youtube-analysis',
    gradient: 'from-red-700 via-pink-700 to-rose-800',
    accentColor: 'bg-red-500',
    rating: 4,
    preview: '/previews/youtube.png',
    video: '/videos/youtube.mp4',
    trailer: '',
    trailerDuration: 0,
    trailerNote: 'Screen recording',
    category: 'Analytics dashboard',
    status: 'Live',
    previewType: 'analytics',
    linkLabel: 'Live Demo',
    linkKind: 'live',
    featured: false,
  },
];

const transition = { type: 'spring' as const, stiffness: 300, damping: 28 };

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  const renderPreview = () => {
    if (project.video) {
      return (
        <video
          src={project.video}
          poster={project.preview ?? undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
        />
      );
    }

    if (project.trailer) {
      return (
        <img
          src={project.trailer}
          alt={`${project.title} — full page`}
          className="w-full h-full object-cover trailer-scroll"
          style={{ animationDuration: `${project.trailerDuration}s` }}
        />
      );
    }

    if (project.preview) {
      return (
        <img
          src={project.preview}
          alt={project.title}
          className="w-full h-full object-cover object-top"
        />
      );
    }

    if (project.previewType === 'wellness') {
      return (
        <div className={`w-full h-full bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_32%)]" />
          <div className="absolute inset-x-8 top-12 flex items-center justify-between text-white/80 text-xs uppercase tracking-[0.28em]">
            <span>Kindling</span>
            <span>Care</span>
          </div>
          <div className="absolute left-1/2 top-1/2 w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-[30px] border border-white/15 bg-white/5 backdrop-blur-md p-5 shadow-[0_25px_60px_rgba(0,0,0,0.35)]">
            <div className="grid grid-cols-[1.2fr_0.8fr] gap-4 h-full">
              <div className="space-y-3">
                <div className="h-5 w-24 rounded-full bg-emerald-300/80" />
                <div className="h-16 rounded-2xl bg-white/10" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-28 rounded-2xl bg-white/8" />
                  <div className="h-28 rounded-2xl bg-white/8" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-20 rounded-2xl bg-white/10" />
                <div className="h-12 rounded-xl bg-emerald-300/80" />
                <div className="h-20 rounded-2xl bg-white/8" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`w-full h-full bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.28),transparent_35%)]" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
        <div className="absolute left-1/2 top-1/2 w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-[28px] border border-white/15 bg-black/20 backdrop-blur-lg p-5 shadow-[0_25px_70px_rgba(0,0,0,0.3)]">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-lime-300" />
              <div className="h-2.5 w-20 rounded-full bg-white/20" />
            </div>
            <div className="grid grid-cols-[1.2fr_0.8fr] gap-3">
              <div className="space-y-3">
                <div className="h-8 rounded-xl bg-white/10" />
                <div className="h-20 rounded-2xl bg-white/10" />
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-14 rounded-xl bg-white/8" />
                  <div className="h-14 rounded-xl bg-white/8" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-24 rounded-2xl bg-white/10" />
                <div className="h-12 rounded-xl bg-lime-300/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-950 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-1/4 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.05, 0.12, 0.05] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-500/8 rounded-full blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(163,230,53,0.15) 1px,transparent 1px),linear-gradient(90deg,rgba(163,230,53,0.15) 1px,transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row min-h-screen">
        {/* ── Sidebar ── */}
        <motion.aside
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...transition, delay: 0.1 }}
          className="w-full md:w-72 flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-800/70 flex flex-row md:flex-col py-4 md:py-10 px-4 gap-2 overflow-x-auto md:overflow-x-visible md:overflow-y-auto"
        >
          <p className="hidden md:block text-xs text-gray-500 uppercase tracking-widest px-3 mb-4">
            Selected work
          </p>

          {projects.map((p, i) => (
            <motion.button
              key={p.title}
              onClick={() => setSelected(i)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...transition, delay: 0.15 + i * 0.08 }}
              whileHover={{ x: 4 }}
              className={`relative w-52 md:w-full flex-shrink-0 text-left rounded-xl transition-all duration-200 group overflow-hidden ${
                p.featured ? 'px-4 py-4' : 'px-4 py-3'
              } ${
                p.featured
                  ? `bg-gradient-to-r from-[#ff3b3b]/10 via-transparent to-[#00f5e0]/10 border ${
                      selected === i ? 'border-lime-400/70' : 'border-lime-400/30'
                    }`
                  : selected === i
                  ? 'bg-lime-400/10 border border-lime-400/50'
                  : 'hover:bg-gray-800/60 border border-transparent'
              }`}
            >
              {/* featured sheen / glow pulse */}
              {p.featured && (
                <motion.div
                  animate={{ opacity: [0.15, 0.4, 0.15] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 -z-10 rounded-xl bg-lime-400/20 blur-xl pointer-events-none"
                />
              )}

              {/* active indicator bar */}
              {selected === i && (
                <motion.div
                  layoutId="activeBar"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-lime-400 rounded-full"
                />
              )}

              <div className="flex items-center justify-between">
                <div className="min-w-0 pl-2">
                  {p.featured && (
                    <span className="inline-block mb-1.5 px-2 py-0.5 rounded-full bg-lime-400/15 text-lime-300 text-[9px] uppercase tracking-[0.18em] font-bold">
                      Featured
                    </span>
                  )}
                  <p
                    className={`text-sm font-semibold truncate transition-colors ${
                      selected === i ? 'text-lime-300' : 'text-gray-300 group-hover:text-white'
                    }`}
                  >
                    {p.title.split('—')[0].trim()}
                  </p>
                  <p className="text-xs text-gray-500 truncate mt-0.5">{p.subtitle}</p>
                </div>
                <ChevronRight
                  size={14}
                  className={`flex-shrink-0 ml-2 transition-colors ${
                    selected === i ? 'text-lime-400' : 'text-gray-600 group-hover:text-gray-400'
                  }`}
                />
              </div>
            </motion.button>
          ))}

          {/* Stats strip */}
          <div className="hidden md:block mt-auto pt-6 border-t border-gray-800/60 px-3">
            <p className="text-xs text-gray-600">
              <span className="text-lime-400 font-bold">{projects.length}</span> featured builds
            </p>
            <p className="text-xs text-gray-600 mt-1">
              <span className="text-lime-400 font-bold">2+</span> years crafting digital products
            </p>
          </div>
        </motion.aside>

        {/* ── Detail Panel ── */}
        <div className="flex-1 min-w-0 overflow-y-auto min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ ...transition, duration: 0.3 }}
              className="min-h-full flex flex-col pb-12"
            >
              {/* Cover area — browser chrome + screenshot */}
              {(() => {
                const cover = (
                  <div className={`relative h-[290px] md:h-[clamp(440px,60vh,700px)] bg-gradient-to-br ${project.gradient} flex flex-col`}>
                    {/* Top strip: a real browser frame only when the cover is a real screenshot,
                        otherwise a case-study label so nothing poses as a screenshot */}
                    {project.preview ? (
                      <div className="flex items-center gap-2 px-4 py-2.5 bg-black/50 backdrop-blur-sm border-b border-white/[0.08] flex-shrink-0 z-10">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                        </div>
                        <div className="flex-1 bg-white/[0.08] rounded px-3 py-1 text-gray-400 font-mono text-[11px] truncate">
                          {project.link ? project.link.replace('https://', '') : project.title}
                        </div>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lime-400 text-xs font-semibold hover:text-lime-300 transition-colors flex-shrink-0"
                          >
                            {project.linkKind === 'live' ? '↗ Live' : '↗ Open'}
                          </a>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between px-5 py-2.5 bg-black/50 backdrop-blur-sm border-b border-white/[0.08] flex-shrink-0 z-10">
                        <span className="text-[10px] uppercase tracking-[0.28em] text-gray-500">
                          Case study
                        </span>
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-lime-400 text-xs font-semibold hover:text-lime-300 transition-colors flex-shrink-0"
                          >
                            {project.link.replace('https://', '').replace(/\/$/, '')} ↗
                          </a>
                        ) : (
                          <span className="text-[10px] uppercase tracking-[0.28em] text-gray-500">
                            {project.status}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Screenshot / trailer */}
                    <div className="flex-1 overflow-hidden relative">
                      {renderPreview()}
                      {(project.trailer || project.video || project.trailerNote) && (
                        <div className="absolute bottom-4 left-5 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-sm px-3 py-1.5">
                          <motion.span
                            animate={{ opacity: [1, 0.25, 1] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                            className="h-1.5 w-1.5 rounded-full bg-lime-400"
                          />
                          <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">
                            {project.trailer && !project.video ? `Trailer · ${project.trailerNote}` : project.trailerNote}
                          </span>
                        </div>
                      )}
                      {/* Bottom fade into body */}
                      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-950 to-transparent pointer-events-none" />
                    </div>

                    {/* Stars */}
                    <div className="absolute bottom-4 right-6 flex items-center gap-1 z-10">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < project.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
                        />
                      ))}
                    </div>
                  </div>
                );

                if (!project.featured) {
                  return <div className="flex-shrink-0">{cover}</div>;
                }

                return (
                  <motion.div
                    animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                    className="flex-shrink-0 p-[1.5px] rounded-[2px] bg-gradient-to-r from-[#ff3b3b]/60 via-lime-400/60 to-[#00f5e0]/60 bg-[length:200%_200%]"
                  >
                    {cover}
                  </motion.div>
                );
              })()}

              {/* Body */}
              <div className="flex-1 px-5 md:px-8 py-8">
                <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_300px] gap-10 items-start max-w-6xl">
                <div className="max-w-3xl">
                {/* Project number + title (moved from cover) */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6"
                >
                  {project.featured && (
                    <div className="flex items-center gap-1.5 mb-2 text-lime-300 text-xs uppercase tracking-[0.2em] font-semibold drop-shadow-[0_0_10px_rgba(163,230,53,0.5)]">
                      <Sparkles size={14} />
                      Featured project
                    </div>
                  )}
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                      Project {selected + 1} of {projects.length}
                    </p>
                    {!project.featured && (
                      <span className="px-2 py-1 rounded-full border border-lime-400/40 bg-lime-400/10 text-[10px] uppercase tracking-[0.2em] text-lime-300">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h1
                    className={`font-bold text-white leading-tight mb-1 ${
                      project.featured ? 'text-4xl drop-shadow-[0_0_18px_rgba(163,230,53,0.25)]' : 'text-3xl'
                    }`}
                  >
                    {project.title}
                  </h1>
                  <p className="text-lime-300 text-sm">{project.subtitle}</p>
                </motion.div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-gray-300 text-base leading-relaxed mb-8"
                >
                  {project.description}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="mb-4"
                >
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">Project type</p>
                  <p className="text-lime-300 text-sm font-medium">{project.category}</p>
                </motion.div>

                {/* Tags */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-8"
                >
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Tech Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 bg-lime-400/8 border border-lime-400/25 rounded-full text-lime-300 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>

                </div>

                {/* Action rail */}
                <motion.aside
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="w-full xl:sticky xl:top-8 rounded-2xl border border-gray-800/80 bg-gray-900/40 backdrop-blur-sm p-5"
                >
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">
                    Take a look
                  </p>

                  {project.link ? (
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={project.featured ? { scale: 1.02 } : undefined}
                      className={`flex items-center justify-center gap-2 w-full font-bold rounded-xl transition-all duration-200 bg-lime-400 hover:bg-lime-300 text-black ${
                        project.featured
                          ? 'py-3.5 shadow-xl shadow-lime-400/40 hover:shadow-lime-400/60'
                          : 'py-3 shadow-lg shadow-lime-400/20 hover:shadow-lime-400/40'
                      }`}
                    >
                      <ExternalLink size={16} />
                      {project.linkLabel}
                    </motion.a>
                  ) : (
                    !project.githubLink && (
                      <span className="flex items-center justify-center w-full rounded-xl border border-gray-700 bg-gray-800/40 py-3 text-xs uppercase tracking-widest text-gray-400">
                        {project.linkLabel}
                      </span>
                    )
                  )}

                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 flex items-center justify-center gap-2 w-full py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl border border-gray-700 hover:border-gray-500 transition-all duration-200"
                    >
                      <Github size={16} />
                      View Code
                    </a>
                  )}

                  {!project.githubLink && (
                    <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-gray-500">
                      <Lock size={12} className="mt-0.5 flex-shrink-0" />
                      Source is private — happy to walk through the code on request
                    </p>
                  )}

                  <dl className="mt-5 pt-4 border-t border-gray-800/80 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-gray-500">Status</dt>
                      <dd className="text-lime-300 font-medium">{project.status}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-gray-500">Type</dt>
                      <dd className="text-gray-300 text-right">{project.category}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-gray-500">Stack</dt>
                      <dd className="text-gray-300 text-right">{project.tags.length} tools</dd>
                    </div>
                  </dl>
                </motion.aside>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
