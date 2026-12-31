/* ============================================================================
   DIGITAL ROCHAK — INTERACTIVE JAVASCRIPT ARCHITECTURE
   Zero dependencies · Vanilla ES6+ · Accessible & Lightweight
   ============================================================================ */

'use strict';

/* ---------- 1. SITE CONFIGURATION (Easy to update) ---------- */
const SITE_CONFIG = {
  email: 'digitalrochak.official@gmail.com',
  phoneRaw: '+9779817379939',
  phoneDisplay: '+977 9817379939',
  whatsappNumber: '9779817379939',
  /**
   * Optional silent background form submission endpoint:
   * Paste your Formspree URL (e.g. 'https://formspree.io/f/xxxxxxx')
   * or Web3Forms endpoint here. When left empty, the form validates cleanly
   * and gives instant one-click Email (mailto:) and WhatsApp dispatch.
   */
  formEndpoint: '',
  /**
   * Replace these with your exact social profile URLs whenever ready.
   */
  socialLinks: {
    facebook: 'https://www.facebook.com/profile.php?id=61573299626869',
    instagram: 'https://www.instagram.com/digitalrochak/',
    linkedin: 'https://www.linkedin.com/in/rochakregmi/',
    youtube: 'https://www.youtube.com/@digitalrochak',
  },
};

/* ---------- 2. STRUCTURED DATA (Services, Projects, Expertise, AI Lab) ---------- */
const SERVICES_DATA = {
  'meta-ads': {
    tag: 'Paid Social · Meta',
    title: 'Facebook & Instagram Ads',
    projectOption: 'Facebook & Instagram Ads',
    desc: 'Strategic paid social campaigns engineered for businesses that want consistent visibility, qualified messages, and structured creative testing across Facebook and Instagram.',
    deliverables: [
      'Campaign structure & audience research',
      'Scroll-stopping ad creative direction & copywriting',
      'Messenger, WhatsApp & Lead Form setup',
      'Pixel / conversion event tracking guidance',
      'Ongoing testing, optimization & transparent reporting',
    ],
    ideal: 'Local businesses, service brands, clinics, education centers, and e-commerce stores aiming to turn social attention into real inquiries.',
    flow: 'Audit → Offer Hook → Creative Test → Scale',
  },
  'google-ads': {
    tag: 'Search Intent · SEM',
    title: 'Google Ads',
    projectOption: 'Google Ads',
    desc: 'High-intent search campaigns built to position your business in front of customers actively searching for your exact product or service.',
    deliverables: [
      'Intent-driven keyword research & negative keyword lists',
      'Compelling search ad copy & asset extensions',
      'Landing page alignment review for conversions',
      'Geographic & schedule targeting setup',
      'Weekly query cleanup & bid optimization',
    ],
    ideal: 'High-intent services, B2B providers, clinics, real estate, and regional businesses ready to capture active search demand.',
    flow: 'Keyword Map → Ad Groups → Landing Alignment → Optimize',
  },
  'lead-generation': {
    tag: 'Acquisition Funnel',
    title: 'Lead Generation',
    projectOption: 'Lead Generation',
    desc: 'Complete lead generation systems connecting targeted traffic to clear offers, low-friction capture forms, and fast response pipelines.',
    deliverables: [
      'Lead magnet / offer framing & audience positioning',
      'Meta Lead Forms, WhatsApp funnels, or landing page setup',
      'Qualification questions to filter low-intent clicks',
      'Instant inquiry notification & handoff workflow',
      'Follow-up messaging templates to improve reply rates',
    ],
    ideal: 'Service-based companies and sales teams that depend on a steady pipeline of serious prospects.',
    flow: 'Attract → Qualify → Capture → Follow Up',
  },
  'local-seo': {
    tag: 'Local Visibility',
    title: 'Local SEO',
    projectOption: 'Local SEO',
    desc: 'Practical local search optimization that helps nearby customers find, trust, and contact your business across Google Search and Maps.',
    deliverables: [
      'Google Business Profile audit & full optimization',
      'Local keyword mapping & service-area content plan',
      'NAP consistency check across key directories',
      'Review generation & professional response workflow',
      'On-page SEO essentials for local landing pages',
    ],
    ideal: 'Shops, clinics, salons, restaurants, institutes, and service providers serving Itahari, Sunsari, or surrounding cities.',
    flow: 'Profile Audit → Keywords → Authority → Maps Growth',
  },
  'graphic-design': {
    tag: 'Visual Identity',
    title: 'Graphic Design',
    projectOption: 'Graphic Design',
    desc: 'Sharp, brand-consistent visual communication crafted to elevate how your business shows up on social media, ads, and digital touchpoints.',
    deliverables: [
      'Social media post & carousel design systems',
      'High-contrast performance ad banners',
      'Promotional posters, flyers & launch visuals',
      'Brand typography, layout & color guidelines',
      'Editable templates for consistent posting',
    ],
    ideal: 'Growing brands that want clean, modern visuals that immediately signal trust and professionalism.',
    flow: 'Brief → Visual Grid → Design → Polish',
  },
  'ai-content': {
    tag: 'AI Studio',
    title: 'AI-Powered Content Creation',
    projectOption: 'AI-Powered Content Creation',
    desc: 'Structured content systems combining modern AI workflows with human brand voice direction so you publish faster without sounding generic.',
    deliverables: [
      'Monthly content pillars & posting calendar',
      'Short-form video scripts & hook variations',
      'Brand-aligned captions, carousels & ad copy',
      'Blog/article outlines optimized for search',
      'Human editing pass for tone & local relevance',
    ],
    ideal: 'Founders and businesses wanting consistent, thoughtful content without spending hours staring at a blank screen.',
    flow: 'Strategy → Prompt System → Human Edit → Publish',
  },
  'ai-video': {
    tag: 'AI Media Production',
    title: 'AI Video Generation',
    projectOption: 'AI Video Generation',
    desc: 'Modern short-form promo videos, product concepts, and reel storyboards produced with AI-assisted visual generation and tight editorial pacing.',
    deliverables: [
      'Creative concepting, hook & storyboard scripting',
      'AI-generated scenes & visual transitions',
      'Voiceover / caption pacing for vertical formats',
      'Platform-ready exports (Reels, Shorts, Ads)',
      'Multiple hook variants for ad testing',
    ],
    ideal: 'Brands needing eye-catching video concepts and promotional reels without heavy traditional studio overhead.',
    flow: 'Hook → Storyboard → AI Scenes → Final Cut',
  },
  'ai-image': {
    tag: 'Generative Art Direction',
    title: 'AI Image Generation',
    projectOption: 'AI Image Generation',
    desc: 'Custom art-directed campaign imagery and product staging visuals created to differentiate your brand from recycled stock photos.',
    deliverables: [
      'Custom concept art & campaign moodboards',
      'Studio-style product background staging',
      'Creative ad visual variations for A/B testing',
      'Consistent brand color & lighting direction',
      'High-resolution retouched final exports',
    ],
    ideal: 'Product brands, e-commerce sellers, and marketers looking for unique visuals tailored to exact campaign ideas.',
    flow: 'Moodboard → Prompt Control → Curate → Retouch',
  },
  'ai-website': {
    tag: 'Web Architecture',
    title: 'AI Website Development',
    projectOption: 'AI Website Development',
    desc: 'Clean, fast, mobile-first portfolio and business websites designed with conversion clarity and built efficiently using modern AI-assisted development.',
    deliverables: [
      'Information architecture & responsive UI design',
      'Clean semantic HTML5, CSS3 & JavaScript builds',
      'SEO-ready metadata, speed & accessibility basics',
      'WhatsApp, email & validated contact form integration',
      'Light/dark mode & subtle interactive polish',
    ],
    ideal: 'Personal brands, startups, and local businesses needing a sharp, trustworthy website that converts visitors into inquiries.',
    flow: 'Wireframe → Design System → Build → Launch',
  },
  automation: {
    tag: 'Marketing Systems',
    title: 'Marketing Automation',
    projectOption: 'Marketing Automation',
    desc: 'Practical automation workflows that connect lead capture, instant messaging, content operations, and tracking so your marketing runs smoothly.',
    deliverables: [
      'Automated lead capture to sheet / CRM routing',
      'Instant email or WhatsApp inquiry response templates',
      'Follow-up reminder & pipeline stage workflows',
      'Repetitive content scheduling & workflow templates',
      'Documentation so your team stays in control',
    ],
    ideal: 'Busy business owners and teams losing warm leads to slow manual replies or scattered spreadsheets.',
    flow: 'Map Bottleneck → Connect Tools → Test → Handover',
  },
};

const PROJECTS_DATA = {
  'dr-identity': {
    industry: 'In-House Brand · Personal Portfolio & Studio',
    title: 'Digital Rochak — Identity & Portfolio Platform',
    desc: 'Built from scratch as the digital flagship for Digital Rochak — preserving the exact original logo identity while translating its black, crisp white, and vibrant orange (#FF7304) palette into a responsive Dark & Light mode web experience.',
    services: ['AI Website Development', 'Graphic Design', 'Brand Strategy'],
    scope: [
      'Zero-alteration logo framing across loader, header & footer',
      'Dual-theme CSS design system (Dark obsidian & Light architectural)',
      'Interactive circuit-trace hero canvas echoing the logo artwork',
      'Interactive service drawer, project filters, expertise inspector & AI Lab',
      'Mobile-first semantic HTML5 with accessible keyboard & focus states',
    ],
    results: 'Live in-house brand website. No fabricated third-party client metrics or invented testimonials are displayed on this portfolio.',
    serviceSelect: 'AI Website Development',
  },
  'meta-funnel-blueprint': {
    industry: 'Framework · Performance Marketing',
    title: 'Paid Ads & Lead Generation Architecture',
    desc: 'A repeatable campaign blueprint designed to move cold regional or niche audiences from initial scroll-stop awareness to qualified WhatsApp, Messenger, or form inquiries.',
    services: ['Facebook & Instagram Ads', 'Google Ads', 'Lead Generation'],
    scope: [
      'Audience segmentation (cold, engaged & retargeting layers)',
      'Creative testing matrix (static graphics, carousels & short reels)',
      'Offer framing aligned to direct-response landing pages or forms',
      'Lead qualification checkpoints before sales handoff',
      'Structured weekly review loop for budget & creative decisions',
    ],
    results: 'Capability blueprint only — real client campaign figures are shared privately when permitted or upon onboarding.',
    serviceSelect: 'Lead Generation',
  },
  'local-seo-system': {
    industry: 'Framework · Local Business Discovery',
    title: 'Local SEO & Maps Discovery Playbook',
    desc: 'A structured optimization roadmap built specifically for businesses in Nepal and regional markets looking to turn local searches into phone calls, direction requests, and walk-in trust.',
    services: ['Local SEO', 'AI-Powered Content Creation'],
    scope: [
      'Google Business Profile category, service & media audit',
      'Local keyword clusters for service + location intent',
      'Consistent NAP (Name, Address, Phone) verification checklist',
      'Customer review collection & response cadence',
      'On-page local schema & fast mobile landing structure',
    ],
    results: 'Framework showcase — custom local audits are prepared per business location upon inquiry.',
    serviceSelect: 'Local SEO',
  },
  'ai-content-pipeline': {
    industry: 'Internal R&D · AI Creative Operations',
    title: 'AI Content, Image & Video Production Pipeline',
    desc: 'A practical production workflow turning a single brand brief into structured campaign angles, AI-assisted visual assets, short-form reel drafts, and human-reviewed publishing calendars.',
    services: ['AI-Powered Content Creation', 'AI Video Generation', 'AI Image Generation'],
    scope: [
      'Centralized brand voice & visual direction prompt pack',
      'Rapid hook, script & caption generation with editorial pass',
      'Custom AI visual concepts for ads and social storytelling',
      'Storyboard-to-reel draft assembly for vertical platforms',
      'Human quality check for accuracy, culture & brand fit',
    ],
    results: 'Internal R&D workflow system — adapted to each business’s industry, tone, and publishing rhythm.',
    serviceSelect: 'AI-Powered Content Creation',
  },
};

const EXPERTISE_DATA = {
  'digital-ads': {
    code: 'EXPERTISE · 01',
    badge: 'Acquisition',
    title: 'Digital Advertising',
    desc: 'Structuring full-funnel Facebook and Instagram advertising campaigns with strong visual hooks, audience testing, and clear conversion tracking.',
    items: [
      'Campaign Architecture & Funnel Mapping',
      'Creative Hook Testing & Ad Copywriting',
      'Audience Research & Retargeting Logic',
      'Budget Pacing & Continuous Iteration',
    ],
    serviceSelect: 'Facebook & Instagram Ads',
  },
  sem: {
    code: 'EXPERTISE · 02',
    badge: 'Search Intent',
    title: 'Search Engine Marketing',
    desc: 'Reaching high-intent buyers through structured Google Search campaigns, disciplined keyword filtering, and aligned landing experiences.',
    items: [
      'High-Intent Keyword & Negative List Strategy',
      'Search Ad Copy & Extension Optimization',
      'Landing Page Relevance & Clarity Review',
      'Search Term Audits & Bid Discipline',
    ],
    serviceSelect: 'Google Ads',
  },
  'lead-gen': {
    code: 'EXPERTISE · 03',
    badge: 'Conversion',
    title: 'Lead Generation',
    desc: 'Building repeatable acquisition pathways that turn digital clicks into genuine business conversations across forms, calls, and WhatsApp.',
    items: [
      'Offer Positioning & Call-to-Action Design',
      'Lead Form, WhatsApp & Landing Page Flows',
      'Lead Qualification Criteria Setup',
      'Fast Follow-Up Response Playbooks',
    ],
    serviceSelect: 'Lead Generation',
  },
  'local-seo': {
    code: 'EXPERTISE · 04',
    badge: 'Organic Growth',
    title: 'Local SEO',
    desc: 'Strengthening local discovery on Google Maps and organic search so nearby customers can easily find, evaluate, and trust your business.',
    items: [
      'Google Business Profile Optimization',
      'Local Keyword & Service-Area Mapping',
      'Review Strategy & Brand Trust Signals',
      'On-Page Essentials & Structured Data',
    ],
    serviceSelect: 'Local SEO',
  },
  'graphic-design': {
    code: 'EXPERTISE · 05',
    badge: 'Brand Visuals',
    title: 'Graphic Design',
    desc: 'Crafting clean, modern social creatives, promotional banners, and visual systems built around typography, contrast, and brand recall.',
    items: [
      'Social Media & Carousel Design Systems',
      'Performance Ad Creatives & Posters',
      'Visual Hierarchy & Brand Consistency',
      'Color, Layout & Typography Discipline',
    ],
    serviceSelect: 'Graphic Design',
  },
  'ai-tools': {
    code: 'EXPERTISE · 06',
    badge: 'Innovation',
    title: 'AI Tools & Technologies',
    desc: 'Staying hands-on with emerging AI models and productivity systems to accelerate research, ideation, visual production, and web execution.',
    items: [
      'Structured Prompt Engineering for Marketing',
      'AI Research & Competitor Synthesis',
      'Evaluating Practical Business AI Use Cases',
      'Human-in-the-Loop Quality Control',
    ],
    serviceSelect: 'Full Digital Growth Strategy',
  },
  'ai-content': {
    code: 'EXPERTISE · 07',
    badge: 'Content Engine',
    title: 'AI Content Creation',
    desc: 'Combining AI-assisted drafting with authentic brand storytelling to produce scripts, captions, visuals, and short-form video concepts at pace.',
    items: [
      'Multi-Format Script & Hook Generation',
      'AI Image & Video Concept Workflows',
      'Brand Voice Calibration & Editing',
      'Consistent Content Calendar Systems',
    ],
    serviceSelect: 'AI-Powered Content Creation',
  },
  'web-dev': {
    code: 'EXPERTISE · 08',
    badge: 'Web Craft',
    title: 'Website Development',
    desc: 'Designing and building fast, mobile-first websites with sharp UI aesthetics, clean semantic code, and clear inquiry conversion paths.',
    items: [
      'Responsive Portfolio & Business Sites',
      'HTML5, CSS3 & Vanilla JavaScript Architecture',
      'Light / Dark Mode & Micro-Interactions',
      'SEO Basics, Accessibility & Form Validation',
    ],
    serviceSelect: 'AI Website Development',
  },
  automation: {
    code: 'EXPERTISE · 09',
    badge: 'Operations',
    title: 'Marketing Automation',
    desc: 'Connecting forms, messaging, spreadsheets, and reminders into dependable workflows that reduce manual work and keep leads warm.',
    items: [
      'Lead Routing & Instant Notification Flows',
      'WhatsApp & Email Follow-Up Sequences',
      'Content & Campaign Ops Streamlining',
      'Simple Maintainable Documentation',
    ],
    serviceSelect: 'Marketing Automation',
  },
};

const LAB_DATA = {
  image: {
    path: 'dr-lab / workflows / ai-image-generation.flow',
    tag: 'Visual Direction',
    title: 'AI Image Generation',
    desc: 'Rapid visual prototyping and studio-grade campaign concepts that turn abstract product ideas into crisp, art-directed imagery tailored to your brand identity.',
    usecases: ['Product Staging', 'Ad Creative Variations', 'Brand Concept Moodboards'],
    pipeline: [
      ['Brand Brief', 'Colors, product angles, target mood'],
      ['Guided Synthesis', 'Structured prompts & lighting control'],
      ['Human Polish', 'Composition check, type & retouch'],
      ['Campaign Asset', 'Ready for Meta, web & print formats'],
    ],
  },
  video: {
    path: 'dr-lab / workflows / ai-video-generation.flow',
    tag: 'Motion Storytelling',
    title: 'AI Video Generation',
    desc: 'Concept-to-reel video production pairing strong opening hooks, AI-generated visual scenes, and crisp editorial pacing designed for modern social feeds.',
    usecases: ['Short-Form Reels', 'Product Explainers', 'Ad Hook Variations'],
    pipeline: [
      ['Hook & Script', 'Audience pain point & clear CTA'],
      ['Visual Scenes', 'Storyboarded AI motion generation'],
      ['Edit & Pacing', 'Captions, rhythm & sound alignment'],
      ['Multi-Format Cut', 'Vertical ad & organic social exports'],
    ],
  },
  web: {
    path: 'dr-lab / workflows / ai-website-development.flow',
    tag: 'Digital Flagships',
    title: 'AI Website Development',
    desc: 'Modern, responsive business and portfolio websites crafted with editorial UI clarity, rapid AI-assisted prototyping, and clean production-ready code.',
    usecases: ['Personal Portfolios', 'Landing Pages', 'Lead Capture Sites'],
    pipeline: [
      ['Site Architecture', 'Clear sections, SEO & conversion path'],
      ['UI Prototyping', 'Design tokens, dark/light & layouts'],
      ['Clean Engineering', 'Responsive HTML5, CSS3 & Vanilla JS'],
      ['Live Deployment', 'Fast, accessible & form-ready'],
    ],
  },
  content: {
    path: 'dr-lab / workflows / ai-content-creation.flow',
    tag: 'Voice & Scale',
    title: 'AI Content Creation',
    desc: 'Repeatable content systems that transform raw business insights into clear captions, ad copy, carousels, and video scripts — always refined by human judgment.',
    usecases: ['Social Calendars', 'Ad Copy Matrices', 'Video Scripts'],
    pipeline: [
      ['Core Insight', 'Offer, audience question or topic'],
      ['Structured Drafts', 'Multi-angle copy via calibrated prompts'],
      ['Human Edit Pass', 'Local context, tone & clarity check'],
      ['Publishing Kit', 'Organized calendar ready to ship'],
    ],
  },
  automation: {
    path: 'dr-lab / workflows / marketing-automation.flow',
    tag: 'Smart Systems',
    title: 'Marketing Automation',
    desc: 'Lean operational pipelines linking lead forms, instant alerts, follow-up templates, and CRM sheets so every inquiry gets timely attention without friction.',
    usecases: ['Lead Routing', 'Instant Follow-Ups', 'Ops Workflows'],
    pipeline: [
      ['Lead Trigger', 'Website form, ad or WhatsApp ping'],
      ['Smart Routing', 'Categorize & log into sheet / CRM'],
      ['Auto-Response', 'Timely acknowledgment & context'],
      ['Human Close', 'Focus time on high-intent buyers'],
    ],
  },
};

/* ---------- 3. UTILITIES ---------- */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

/* ---------- 4. PRELOADER ---------- */
function initPreloader() {
  const preloader = $('#preloader');
  const fill = $('#preloader-fill');
  if (!preloader) {
    document.body.classList.add('is-loaded');
    return;
  }

  let progress = 0;
  const finish = () => {
    if (fill) fill.style.width = '100%';
    preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  };

  if (prefersReducedMotion) {
    finish();
    return;
  }

  const timer = setInterval(() => {
    progress += 22;
    if (fill) fill.style.width = `${Math.min(progress, 94)}%`;
    if (progress >= 94) clearInterval(timer);
  }, 90);

  const doneAfter = () => {
    clearInterval(timer);
    setTimeout(finish, 260);
  };

  if (document.readyState === 'complete') {
    setTimeout(doneAfter, 350);
  } else {
    window.addEventListener('load', doneAfter, { once: true });
    // Safety fallback so preloader never hangs
    setTimeout(doneAfter, 1600);
  }
}

/* ---------- 5. THEME TOGGLE (Dark / Light / Deep Sky Blue) ---------- */
function initThemeToggle() {
  const btn = $('#theme-toggle');
  const label = $('#theme-toggle-label');
  const metaTheme = $('#meta-theme-color');
  const root = document.documentElement;
  const themes = ['dark', 'light', 'sky'];
  const themeMeta = {
    dark: { label: 'Dark', color: '#080808', toast: 'Dark mode', nextLabel: 'light' },
    light: { label: 'Light', color: '#FAFAFA', toast: 'Light mode', nextLabel: 'deep sky blue' },
    sky: { label: 'Sky', color: '#040B14', toast: 'Deep Sky Blue mode', nextLabel: 'dark' },
  };

  const applyTheme = (theme) => {
    const safeTheme = themes.includes(theme) ? theme : 'dark';
    const info = themeMeta[safeTheme];
    root.setAttribute('data-theme', safeTheme);
    if (btn) {
      btn.setAttribute('aria-label', `Current theme: ${info.label}. Switch to ${info.nextLabel} mode`);
      btn.setAttribute('title', `Theme: ${info.label} — click for ${info.nextLabel}`);
    }
    if (label) label.textContent = info.label;
    if (metaTheme) metaTheme.setAttribute('content', info.color);
    try {
      localStorage.setItem('dr-theme', safeTheme);
    } catch (_) {}
  };

  const current = root.getAttribute('data-theme');
  applyTheme(themes.includes(current) ? current : 'dark');

  if (btn) {
    btn.addEventListener('click', () => {
      const curr = root.getAttribute('data-theme');
      const idx = themes.indexOf(curr);
      const next = themes[(idx + 1) % themes.length];
      applyTheme(next);
      showToast(`Switched to ${themeMeta[next].toast}`);
    });
  }
}

/* ---------- 6. HEADER, SCROLL PROGRESS, ACTIVE NAV & BACK TO TOP ---------- */
function initNavigation() {
  const header = $('#site-header');
  const progressBar = $('#scroll-progress-bar');
  const navLinks = $$('.primary-nav .nav-link');
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? $(id) : null;
    })
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (y < 260) {
      navLinks.forEach((link) => link.classList.remove('is-active'));
    }

    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min((y / maxScroll) * 100, 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active nav spy
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -54% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  // Mobile drawer
  const menuBtn = $('#menu-toggle');
  const drawer = $('#mobile-drawer');
  const setDrawer = (open) => {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  };

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const isOpen = drawer && drawer.classList.contains('is-open');
      setDrawer(!isOpen);
    });
  }

  $$('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });

  // Back to top
  const backTop = $('#back-to-top');
  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  // Apply configured social links
  $$('[data-social]').forEach((el) => {
    const key = el.getAttribute('data-social');
    if (key && SITE_CONFIG.socialLinks[key]) {
      el.setAttribute('href', SITE_CONFIG.socialLinks[key]);
    }
  });
}

/* ---------- 7. HERO INTERACTIVE CIRCUIT CANVAS (echoes brand logo traces) ---------- */
function initHeroCanvas() {
  const canvas = $('#hero-canvas');
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0;
  let h = 0;
  let nodes = [];
  let rafId = null;
  const pointer = { x: -9999, y: -9999, active: false };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(w * dpr));
    canvas.height = Math.max(1, Math.floor(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(Math.max(Math.floor((w * h) / 28000), 18), 46);
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 1.1,
    }));
  };

  const getColors = () => {
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') {
      return {
        line: 'rgba(10, 10, 10, 0.075)',
        accentLine: 'rgba(0, 145, 210, 0.36)',
        node: 'rgba(10, 10, 10, 0.22)',
        accentNode: 'rgba(0, 145, 210, 0.85)',
      };
    }
    if (theme === 'sky') {
      return {
        line: 'rgba(120, 205, 255, 0.09)',
        accentLine: 'rgba(0, 191, 255, 0.44)',
        node: 'rgba(140, 215, 255, 0.30)',
        accentNode: 'rgba(0, 191, 255, 0.92)',
      };
    }
    return {
      line: 'rgba(255, 255, 255, 0.065)',
      accentLine: 'rgba(0, 191, 255, 0.34)',
      node: 'rgba(255, 255, 255, 0.22)',
      accentNode: 'rgba(0, 191, 255, 0.85)',
    };
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    const colors = getColors();

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      // Connect nearby nodes with clean orthogonal-inspired hairline links
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          ctx.beginPath();
          ctx.strokeStyle = colors.line;
          ctx.lineWidth = 1;
          ctx.moveTo(a.x, a.y);
          // Subtle circuit elbow line
          const midX = a.x + dx * 0.55;
          ctx.lineTo(midX, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Pointer proximity highlight
      const pd = pointer.active ? Math.hypot(pointer.x - a.x, pointer.y - a.y) : 9999;
      const near = pd < 170;
      if (near) {
        ctx.beginPath();
        ctx.strokeStyle = colors.accentLine;
        ctx.lineWidth = 1;
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(a.x, a.y, near ? a.r + 1.1 : a.r, 0, Math.PI * 2);
      ctx.fillStyle = near ? colors.accentNode : colors.node;
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  };

  const hero = $('#hero');
  if (hero) {
    hero.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    hero.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
  }

  resize();
  window.addEventListener('resize', resize);
  draw();

  // Pause animation when hero scrolls far out of view for efficiency
  if ('IntersectionObserver' in window && hero) {
    new IntersectionObserver((entries) => {
      const visible = entries[0].isIntersecting;
      if (visible && !rafId) {
        draw();
      } else if (!visible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }).observe(hero);
  }
}

/* ---------- 8. SCROLL REVEALS & ANIMATED COUNTERS ---------- */
function initRevealsAndCounters() {
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => revObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Animated Counters
  const counters = $$('.counter');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const cObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => cObs.observe(c));
  } else {
    counters.forEach((c) => animateCounter(c));
  }
}

/* ---------- 9. MAGNETIC HOVER BUTTONS ---------- */
function initMagneticButtons() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;
  $$('.magnetic').forEach((btn) => {
    const strength = parseFloat(btn.getAttribute('data-magnetic-strength') || '0.18');
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ---------- 10. MODALS (Services & Projects) ---------- */
function selectProjectTypeAndScroll(serviceLabel) {
  const select = $('#field-project');
  if (select && serviceLabel) {
    select.value = serviceLabel;
  }
  const contact = $('#contact');
  if (contact) {
    contact.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    setTimeout(() => {
      const nameField = $('#field-name');
      if (nameField) nameField.focus({ preventScroll: true });
    }, 520);
  }
}

function initModals() {
  const serviceModal = $('#service-modal');
  const projectModal = $('#project-modal');
  let activeServiceSelect = '';
  let activeProjectSelect = '';

  const openModal = (modal) => {
    if (!modal) return;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    const closeBtn = $('.modal__close', modal);
    if (closeBtn) closeBtn.focus();
  };

  const closeAll = () => {
    [serviceModal, projectModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.classList.remove('no-scroll');
  };

  // Service modal triggers
  $$('[data-open-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-service');
      const data = SERVICES_DATA[id];
      if (!data || !serviceModal) return;

      $('#service-modal-tag').textContent = data.tag;
      $('#service-modal-title').textContent = data.title;
      $('#service-modal-desc').textContent = data.desc;
      $('#service-modal-ideal').textContent = data.ideal;
      $('#service-modal-flow').textContent = data.flow;
      const list = $('#service-modal-deliverables');
      list.innerHTML = data.deliverables.map((item) => `<li>${item}</li>`).join('');
      activeServiceSelect = data.projectOption;
      openModal(serviceModal);
    });
  });

  // Project modal triggers
  $$('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-open-project');
      const data = PROJECTS_DATA[id];
      if (!data || !projectModal) return;

      $('#project-modal-industry').textContent = data.industry;
      $('#project-modal-title').textContent = data.title;
      $('#project-modal-desc').textContent = data.desc;
      $('#project-modal-results').textContent = data.results;
      $('#project-modal-services').innerHTML = data.services.map((s) => `<span>${s}</span>`).join('');
      $('#project-modal-scope').innerHTML = data.scope.map((s) => `<li>${s}</li>`).join('');
      activeProjectSelect = data.serviceSelect;
      openModal(projectModal);
    });
  });

  const serviceInquire = $('#service-modal-inquire');
  if (serviceInquire) {
    serviceInquire.addEventListener('click', () => {
      closeAll();
      selectProjectTypeAndScroll(activeServiceSelect);
    });
  }

  const projectInquire = $('#project-modal-inquire');
  if (projectInquire) {
    projectInquire.addEventListener('click', () => {
      closeAll();
      selectProjectTypeAndScroll(activeProjectSelect);
    });
  }

  $$('[data-close-modal]').forEach((el) => el.addEventListener('click', closeAll));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
      const drawer = $('#mobile-drawer');
      if (drawer && drawer.classList.contains('is-open')) {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        const menuBtn = $('#menu-toggle');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('no-scroll');
      }
    }
  });
}

/* ---------- 11. PROJECT FILTERING ---------- */
function initProjectFilters() {
  const chips = $$('.filter-chip');
  const cards = $$('#projects-grid .project-card');
  if (!chips.length || !cards.length) return;

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.getAttribute('data-filter');
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

/* ---------- 12. EXPERTISE INTERACTIVE INSPECTOR ---------- */
function initExpertiseInspector() {
  const cards = $$('.skill-card');
  const code = $('#inspector-code');
  const badge = $('#inspector-badge');
  const title = $('#inspector-title');
  const desc = $('#inspector-desc');
  const list = $('#inspector-list');
  const cta = $('#inspector-cta');
  if (!cards.length || !title) return;

  let currentService = EXPERTISE_DATA['digital-ads'].serviceSelect;

  const selectSkill = (key) => {
    const data = EXPERTISE_DATA[key];
    if (!data) return;
    code.textContent = data.code;
    badge.textContent = data.badge;
    title.textContent = data.title;
    desc.textContent = data.desc;
    list.innerHTML = data.items.map((item) => `<li>${item}</li>`).join('');
    currentService = data.serviceSelect;
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-skill');
      cards.forEach((c) => {
        const active = c === card;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      selectSkill(key);
    });
  });

  if (cta) {
    cta.addEventListener('click', (e) => {
      e.preventDefault();
      selectProjectTypeAndScroll(currentService);
    });
  }
}

/* ---------- 13. WORK PROCESS TIMELINE ---------- */
function initProcessTimeline() {
  const steps = $$('.process-step');
  const fill = $('#process-fill');
  if (!steps.length) return;

  const activate = (index) => {
    steps.forEach((step, idx) => {
      step.classList.toggle('is-active', idx <= index);
    });
    if (fill) {
      fill.style.width = `${((index + 1) / steps.length) * 100}%`;
    }
  };

  steps.forEach((step, idx) => {
    step.addEventListener('mouseenter', () => activate(idx));
    step.addEventListener('click', () => activate(idx));
  });
}

/* ---------- 14. AI & TECHNOLOGY LAB CONSOLE ---------- */
function initAILab() {
  const tabs = $$('.lab-tab');
  const path = $('#lab-path');
  const tag = $('#lab-tag');
  const title = $('#lab-module-title');
  const desc = $('#lab-module-desc');
  const usecases = $('#lab-usecases');
  if (!tabs.length || !title) return;

  const setModule = (key) => {
    const data = LAB_DATA[key];
    if (!data) return;
    path.textContent = data.path;
    tag.textContent = data.tag;
    title.textContent = data.title;
    desc.textContent = data.desc;
    usecases.innerHTML = data.usecases.map((u) => `<span>${u}</span>`).join('');
    data.pipeline.forEach(([nodeTitle, nodeDesc], i) => {
      const t = $(`#pipe-${i + 1}-title`);
      const d = $(`#pipe-${i + 1}-desc`);
      if (t) t.textContent = nodeTitle;
      if (d) d.textContent = nodeDesc;
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-lab');
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      setModule(key);
    });
  });
}

/* ---------- 15. COPY EMAIL & CONTACT FORM ---------- */
function initCopyButtons() {
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy');
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Email copied to clipboard');
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
        showToast('Email copied to clipboard');
      }
      const prev = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    });
  });
}

function initContactForm() {
  const form = $('#contact-form');
  const status = $('#form-status');
  const submitBtn = $('#submit-btn');
  if (!form) return;

  const fields = {
    name: { el: $('#field-name'), err: $('#error-name') },
    email: { el: $('#field-email'), err: $('#error-email') },
    phone: { el: $('#field-phone'), err: $('#error-phone') },
    project: { el: $('#field-project'), err: $('#error-project') },
    message: { el: $('#field-message'), err: $('#error-message') },
  };

  const setError = (key, msg) => {
    const f = fields[key];
    if (!f) return;
    f.err.textContent = msg;
    f.el.closest('.form-group').classList.toggle('has-error', Boolean(msg));
  };

  const validate = () => {
    let valid = true;
    const nameVal = fields.name.el.value.trim();
    const emailVal = fields.email.el.value.trim();
    const phoneVal = fields.phone.el.value.trim();
    const projectVal = fields.project.el.value.trim();
    const msgVal = fields.message.el.value.trim();

    if (nameVal.length < 2) {
      setError('name', 'Please enter your full name.');
      valid = false;
    } else setError('name', '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    } else setError('email', '');

    if (!/^[+\d\s()-]{7,20}$/.test(phoneVal)) {
      setError('phone', 'Please enter a valid phone or WhatsApp number.');
      valid = false;
    } else setError('phone', '');

    if (!projectVal) {
      setError('project', 'Please choose a project type.');
      valid = false;
    } else setError('project', '');

    if (msgVal.length < 10) {
      setError('message', 'Please share a few details (at least 10 characters).');
      valid = false;
    } else setError('message', '');

    return { valid, data: { nameVal, emailVal, phoneVal, projectVal, msgVal } };
  };

  Object.keys(fields).forEach((key) => {
    fields[key].el.addEventListener('input', () => {
      if (fields[key].err.textContent) setError(key, '');
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const { valid, data } = validate();
    if (!valid) {
      status.hidden = true;
      showToast('Please fix the highlighted fields.');
      return;
    }

    const subject = `Project Inquiry: ${data.projectVal} — ${data.nameVal}`;
    const bodyText = [
      `Name: ${data.nameVal}`,
      `Email: ${data.emailVal}`,
      `Phone / WhatsApp: ${data.phoneVal}`,
      `Project Type: ${data.projectVal}`,
      '',
      'Message:',
      data.msgVal,
    ].join('\n');

    const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    const waHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(`Hello Digital Rochak!\n\n${bodyText}`)}`;

    // If a live backend endpoint is configured in SITE_CONFIG.formEndpoint
    if (SITE_CONFIG.formEndpoint) {
      submitBtn.disabled = true;
      const origLabel = submitBtn.querySelector('span').textContent;
      submitBtn.querySelector('span').textContent = 'Sending...';
      try {
        const res = await fetch(SITE_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: data.nameVal,
            email: data.emailVal,
            phone: data.phoneVal,
            projectType: data.projectVal,
            message: data.msgVal,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        status.hidden = false;
        status.innerHTML = `<strong>Message sent!</strong> Thanks, ${escapeHtml(data.nameVal)}. Your inquiry has been delivered to Digital Rochak. Expect a reply soon.`;
        form.reset();
        showToast('Message sent successfully');
      } catch (_) {
        status.hidden = false;
        status.innerHTML = `<strong>Could not reach the form server right now.</strong> Send your validated inquiry directly instead:
          <div class="form-status__actions">
            <a class="btn btn--primary btn--sm" href="${mailtoHref}">Open Email Draft</a>
            <a class="btn btn--outline btn--sm" href="${waHref}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
          </div>`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = origLabel;
      }
      return;
    }

    // Default transparent direct delivery (no fake success claims)
    status.hidden = false;
    status.innerHTML = `<strong>Your inquiry is validated and ready to send.</strong> Choose your preferred instant channel below:
      <div class="form-status__actions">
        <a class="btn btn--primary btn--sm" href="${mailtoHref}">Send via Email App</a>
        <a class="btn btn--outline btn--sm" href="${waHref}" target="_blank" rel="noopener noreferrer">Send via WhatsApp</a>
      </div>`;
    showToast('Inquiry ready — choose Email or WhatsApp');
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

/* ---------- 16. INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = $('#current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initThemeToggle();
  initPreloader();
  initNavigation();
  initHeroCanvas();
  initRevealsAndCounters();
  initMagneticButtons();
  initModals();
  initProjectFilters();
  initExpertiseInspector();
  initProcessTimeline();
  initAILab();
  initCopyButtons();
  initContactForm();
});
