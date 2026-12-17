<script setup lang="ts">
const projects = [
  {
    logo: '/logos/sanad.png',
    logoInset: true,
    title: 'Sanad',
    subtitle: 'Graduation project, academy creator platform with an AI Studio',
    dates: 'Dec 2025 - Dec 2026',
    stats: ['University of Jeddah', 'Team of 5'],
    video: {
      src: '/videos/sanad.mp4',
      poster: '/videos/sanad-poster.jpg',
      label: 'Sanad showcase video',
    },
    points: [
      'Built the AI Studio inside Sanad, which turns an instructor\'s course idea into a full course with animated, narrated lesson videos',
      'AI agents draft the course brief, syllabus, each lesson and its quiz, and a final exam, and the instructor reviews and edits every step before publishing',
      'Each lesson becomes a storyboard of scenes (slides) with visuals and narration, and instructors manage every scene on its own: edit it, or regenerate it with an extra instruction',
      'Scenes are connected with animated transitions (fade, slide, wipe) across 11 scene types such as title, diagram, code, stat, timeline and comparison',
      'Added voice to the motion: ElevenLabs narration for each scene, with its timestamps turned into word-synced captions in Arabic and English',
      'A background worker renders the storyboards into MP4 lesson videos with Remotion, and publishing adds the videos, a PowerPoint reading deck and the quizzes to the course',
      'The platform also gives each instructor a branded academy on its own subdomain, with a course chatbot (RAG), flashcards, study plans and live sessions for students',
    ],
    technologies: ['Next.js', 'React', 'Supabase', 'PostgreSQL', 'pgvector', 'Mastra', 'OpenRouter', 'Remotion', 'ElevenLabs', 'LiveKit', 'Tailwind CSS'],
  },
  {
    logo: '/logos/suhol.png',
    logoInset: true,
    title: 'Suhol',
    subtitle: 'Software and AI Engineer, AI-powered project management',
    stats: ['600+ users'],
    points: [
      'Build core features of an AI-powered project management platform serving 600+ users',
      'Integrated payments with Streampay.sa and meetings with LiveKit',
      'Built realtime chat on Supabase, the platform\'s development backend',
    ],
    technologies: ['Docker', 'Nuxt.js', 'Vue.js', 'Supabase', 'LiveKit', 'Streampay', 'Git', 'Mastra'],
    link: { label: 'suhol.ai', href: 'https://suhol.ai' },
  },
  {
    logo: '/logos/darb.png',
    title: 'Darb',
    subtitle: 'Founder, AI learning coach',
    stats: [],
    points: [
      'Designed and built solo an AI learning coach for any goal, from university exams and certifications to languages and new skills',
      'Learners set a goal and add their materials, and Darb builds a day-by-day plan, summaries, flashcards, and quizzes, then tracks how ready they are',
      'Built AI pipelines and agents with Mastra for document analysis, concept extraction, and RAG chat over materials using pgvector',
      'Implemented spaced repetition with FSRS, plus quizzes that are validated, scored for quality, and deduplicated',
      'Arabic first with full RTL and English support, installable as a PWA with push reminders',
    ],
    technologies: ['Nuxt.js', 'Vue.js', 'PostgreSQL', 'pgvector', 'Drizzle', 'Better Auth', 'Mastra', 'OpenRouter', 'Cloudflare R2', 'Zod'],
    link: { label: 'darbedu.com', href: 'https://darbedu.com' },
  },
  {
    logo: '/logos/planebot.png',
    title: 'PlaneBot',
    subtitle: 'Software Engineer, Discord server management bot',
    stats: ['300K+ members', '1,200+ servers'],
    points: [
      'Built and deployed the full-stack dashboard with Next.js and MySQL, using Zod for runtime validation',
      'Added a Redis caching layer and Next.js ISR, reducing database load and reaching sub-second dashboard responses',
      'Developed real-time server statistics, aggregated analytics, and modular settings panels with shadcn/ui and Tailwind CSS',
    ],
    technologies: ['Next.js', 'Node.js', 'MySQL', 'Redis', 'Zod'],
    link: { label: 'planebot.xyz', href: 'https://planebot.xyz' },
  },
  {
    logo: '/logos/mezlabot.jpg',
    title: 'MezlaBot',
    subtitle: 'Telegram moderation bot',
    stats: ['1M+ users', '154K+ banned'],
    points: [
      'Built a Telegram moderation bot with Node.js and Telegraf, serving over 1 million registered users across 1,700+ groups.',
      'Trained an offline Naive Bayes classifier on the bot\'s own labeled messages to detect spam and ads without an external AI API.',
      'Engineered Arabic text normalization and SimHash fingerprinting to catch disguised and reworded spam, even with changed numbers, emojis, or spacing.',
      'Implemented network-wide bans that remove confirmed ad accounts from every group, with over 154,000 accounts banned.',
      'Built moderation and group management tools, including warnings, member reports, scheduled messages, auto-replies, and member ranks.',
      'Designed hybrid storage using MySQL with a JSON cache layer and Cloudflare R2 for files, deployed with PM2.',
    ],
    technologies: ['Node.js', 'Telegraf', 'MySQL', 'Natural (NLP)', 'Naive Bayes', 'SimHash', 'Cloudflare R2', 'PM2'],
    link: { label: 't.me/MezlaBot', href: 'https://t.me/MezlaBot' },
  },
  {
    logo: '/logos/countdown.jpg',
    title: 'Academic Semester Countdown Bot',
    subtitle: 'Automated X bot',
    stats: ['2.1k+ followers'],
    points: [
      'Posts daily academic semester progress',
      'Each update shows a progress bar, completion percentage, days remaining, and weekly milestones',
    ],
    technologies: ['Node.js', 'X API', 'Automation'],
    link: { label: 'x.com/timer_uj', href: 'https://x.com/timer_uj' },
  },
  {
    logo: '/logos/lifehost.png',
    logoInset: true,
    title: 'Life Host',
    subtitle: 'Founder, VPS hosting provider',
    stats: ['300+ customers'],
    points: [
      'Founded a VPS hosting service with Anti-DDoS protection at 13 years old, providing Windows and Linux VPS',
      'Managed dedicated servers and their infrastructure, using SolusVM and Virtualizor panels with KVM and Xen virtualization to build automatic VPS deployment',
      'Gained more than 300 customers in a short time',
      'Solved the complex infrastructure and customer issues that came up while running the service',
    ],
    technologies: ['Network', 'SolusVM', 'Virtualizor', 'Cloud & Servers Management', 'KVM', 'Xen', 'Auto Deploy Systems', 'CentOS', 'Hetzner', 'WHMCS', 'tawk.to', 'HTML', 'CSS', 'JavaScript', 'Express.js', 'MySQL'],
    link: { label: 'life-host.co', href: 'https://life-host.co' },
  },
]
</script>

<template>
  <section id="projects" class="pt-12">
    <SectionTitle title="Projects" />
    <div class="grid gap-4 lg:grid-cols-2">
      <WorkCard v-for="project in projects" :key="project.title" v-bind="project" />
    </div>
  </section>
</template>
