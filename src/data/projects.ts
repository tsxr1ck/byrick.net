import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'clinicsapp',
    title: 'ClinicsApp',
    description: 'Multi-tenant clinic management system featuring automated WhatsApp integration.',
    category: 'Web',
    initial: 'C',
    year: '2026',
    tags: ['React', 'Supabase', 'Baileys', 'Node.js'],
    stack: ['React', 'Supabase', 'Baileys', 'Node.js'],
    body: 'ClinicsApp is a modern multi-tenant clinic management platform. It streamlines doctor scheduling, patient electronic health records (EHR), and automated patient engagement. The system features a native WhatsApp bridge using Baileys to send real-time appointment confirmations, reminders, and follow-ups, reducing patient no-show rates dramatically.',
    features: [
      'Multi-tenant data isolation and secure EHR storage',
      'Automated WhatsApp appointment confirmations and reminders',
      'Interactive scheduling dashboard for doctors and administrative staff',
      'Real-time analytics on patient attendance and session history'
    ],
    url: 'https://github.com/tsxr1ck/ClinicsApp',
    link: 'https://github.com/tsxr1ck/ClinicsApp'
  },
  {
    id: 'kaia',
    title: 'KΛIΛ',
    description: 'Autonomous life context manager integrating scheduling and automated task routing.',
    category: 'Backend',
    initial: 'K',
    year: '2026',
    tags: ['Bun', 'Telegram API', 'TypeScript'],
    stack: ['Bun', 'Telegram API', 'TypeScript', 'SQLite'],
    body: 'KΛIΛ is an autonomous personal assistant and life context manager. It runs on Bun for maximum performance and exposes a direct interface through a custom Telegram Bot. KΛIΛ integrates calendar scheduling, context-aware reminders, and automated task routing using AI-driven parsing of natural language inputs.',
    features: [
      'Natural language conversation interface via Telegram Bot API',
      'Dynamic scheduling engine that updates daily routines based on urgency',
      'Automated routing of tasks to external calendar and notification services',
      'Ultralight execution context running on Bun and SQLite'
    ],
    url: 'https://github.com/tsxr1ck/kaia',
    link: 'https://github.com/tsxr1ck/kaia'
  },
  {
    id: 'anchormd',
    title: 'anchor.md',
    description: 'Web application for defining project architectures and generating configuration files for Claude Code CLI.',
    category: 'Web',
    initial: 'A',
    year: '2026',
    tags: ['React', 'Vite', 'Tailwind'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'TypeScript'],
    body: 'anchor.md is an interactive developer tool designed to map project architectures and export standard system configurations. By visualising dependencies and modules, anchor.md generates optimized config files designed specifically for fast onboarding and indexing by the Claude Code CLI, helping developers set up their workspace in seconds.',
    features: [
      'Visual architectural project mapper and dependency graph',
      'Automatic config generator tailored for Claude Code CLI environments',
      'Live markdown spec preview and copy-to-clipboard functionality',
      'Sleek, responsive client-side interface built with React and Tailwind'
    ],
    url: 'https://anchor.byrick.net',
    link: 'https://anchor.byrick.net'
  },
  {
    id: 'clipify-asmr',
    title: 'Clipify ASMR',
    description: 'Desktop platform for automated video content generation using AI models.',
    category: 'Desktop',
    initial: 'C',
    year: '2025',
    tags: ['Electron', 'React', 'Video APIs'],
    stack: ['Electron', 'React', 'Node.js', 'FFmpeg'],
    body: 'Clipify ASMR is a specialized desktop automation application created for video content creators. Using Electron and custom FFmpeg bindings, it automates the creation of high-fidelity ASMR compilation videos. The application slices high-resolution clips, syncs them to relaxing background audio tracks, and generates ready-to-publish media files in batch operations.',
    features: [
      'Desktop integration via Electron and React UI',
      'Automated batch video slicing and FFmpeg stitching',
      'High-fidelity spatial audio overlays and sync',
      'Export profiles optimized for TikTok, YouTube Shorts, and Reels'
    ],
    url: 'https://github.com/tsxr1ck/clipify-asmr',
    link: 'https://github.com/tsxr1ck/clipify-asmr'
  }
]

export const categories = ['All', 'Web', 'Mobile', 'Design', 'Backend', 'Desktop'] as const
