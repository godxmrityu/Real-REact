import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  GitBranch,
  GitPullRequest,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Terminal,
  Code2,
  Cpu,
  Lock,
  Globe,
  Play,
  Check,
  Command,
  MessageSquare,
  GitCommit,
  FolderGit2,
  Zap,
  ExternalLink
} from 'lucide-react';

const OctocatLogo = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const NAV_DROPDOWNS = {
  Product: [
    { name: 'GitHub Copilot', desc: 'Write better code with AI', icon: Sparkles },
    { name: 'Actions', desc: 'Automate any workflow', icon: Zap },
    { name: 'Packages', desc: 'Host and manage packages', icon: FolderGit2 },
    { name: 'Security', desc: 'Find and fix vulnerabilities', icon: ShieldCheck },
    { name: 'Codespaces', desc: 'Instant dev environments', icon: Terminal }
  ],
  Solutions: [
    { name: 'Enterprise', desc: 'Scale securely across teams', icon: Globe },
    { name: 'Startups', desc: 'Ship faster from day one', icon: Cpu },
    { name: 'DevSecOps', desc: 'Security built into workflows', icon: Lock },
    { name: 'CI/CD & Automation', desc: 'Continuous delivery at scale', icon: Play }
  ],
  Resources: [
    { name: 'Learning Pathways', desc: 'Interactive developer guides', icon: Code2 },
    { name: 'White Papers', desc: 'Engineering insights & reports', icon: ExternalLink },
    { name: 'Customer Stories', desc: 'How top teams build on GitHub', icon: MessageSquare }
  ],
  'Open Source': [
    { name: 'GitHub Sponsors', desc: 'Fund open source developers', icon: Sparkles },
    { name: 'The ReadME Project', desc: 'GitHub community articles', icon: Globe },
    { name: 'Repositories', desc: 'Explore trending projects', icon: GitBranch }
  ]
};

const CODE_SNIPPETS = {
  'App.jsx': [
    { num: 1, tokens: [{ text: 'import ', cls: 'text-pink-400' }, { text: 'React ', cls: 'text-sky-300' }, { text: 'from ', cls: 'text-pink-400' }, { text: "'react'", cls: 'text-amber-300' }, { text: ';', cls: 'text-slate-400' }] },
    { num: 2, tokens: [{ text: 'import ', cls: 'text-pink-400' }, { text: '{ Globe, Deploy } ', cls: 'text-sky-300' }, { text: 'from ', cls: 'text-pink-400' }, { text: "'@github/core'", cls: 'text-amber-300' }, { text: ';', cls: 'text-slate-400' }] },
    { num: 3, tokens: [] },
    { num: 4, tokens: [{ text: 'export default function ', cls: 'text-pink-400' }, { text: 'App', cls: 'text-purple-300' }, { text: '() {', cls: 'text-slate-300' }] },
    { num: 5, tokens: [{ text: '  return ', cls: 'text-pink-400' }, { text: '(', cls: 'text-slate-300' }] },
    { num: 6, tokens: [{ text: '    <', cls: 'text-slate-400' }, { text: 'Deploy ', cls: 'text-emerald-400' }, { text: 'region', cls: 'text-sky-300' }, { text: '=', cls: 'text-pink-400' }, { text: '"global"', cls: 'text-amber-300' }, { text: '>', cls: 'text-slate-400' }] },
    { num: 7, tokens: [{ text: '      <', cls: 'text-slate-400' }, { text: 'Globe ', cls: 'text-emerald-400' }, { text: 'liveCommits', cls: 'text-sky-300' }, { text: '={', cls: 'text-slate-300' }, { text: 'true', cls: 'text-purple-400' }, { text: '} />', cls: 'text-slate-400' }] },
    { num: 8, tokens: [{ text: '    </', cls: 'text-slate-400' }, { text: 'Deploy', cls: 'text-emerald-400' }, { text: '>', cls: 'text-slate-400' }] },
    { num: 9, tokens: [{ text: '  );', cls: 'text-slate-300' }] },
    { num: 10, tokens: [{ text: '}', cls: 'text-slate-300' }] }
  ],
  'Header.jsx': [
    { num: 1, tokens: [{ text: 'export const ', cls: 'text-pink-400' }, { text: 'Header ', cls: 'text-purple-300' }, { text: '= ({ user }) => (', cls: 'text-slate-300' }] },
    { num: 2, tokens: [{ text: '  <', cls: 'text-slate-400' }, { text: 'nav ', cls: 'text-emerald-400' }, { text: 'className', cls: 'text-sky-300' }, { text: '=', cls: 'text-pink-400' }, { text: '"flex items-center gap-6"', cls: 'text-amber-300' }, { text: '>', cls: 'text-slate-400' }] },
    { num: 3, tokens: [{ text: '    <', cls: 'text-slate-400' }, { text: 'Octocat ', cls: 'text-emerald-400' }, { text: 'size', cls: 'text-sky-300' }, { text: '={', cls: 'text-slate-300' }, { text: '32', cls: 'text-purple-400' }, { text: '} />', cls: 'text-slate-400' }] },
    { num: 4, tokens: [{ text: '    <', cls: 'text-slate-400' }, { text: 'CommandPalette ', cls: 'text-emerald-400' }, { text: 'shortcut', cls: 'text-sky-300' }, { text: '=', cls: 'text-pink-400' }, { text: '"/"', cls: 'text-amber-300' }, { text: ' />', cls: 'text-slate-400' }] },
    { num: 5, tokens: [{ text: '    <', cls: 'text-slate-400' }, { text: 'UserMenu ', cls: 'text-emerald-400' }, { text: 'profile', cls: 'text-sky-300' }, { text: '={user} />', cls: 'text-slate-300' }] },
    { num: 6, tokens: [{ text: '  </', cls: 'text-slate-400' }, { text: 'nav', cls: 'text-emerald-400' }, { text: '>', cls: 'text-slate-400' }] },
    { num: 7, tokens: [{ text: ');', cls: 'text-slate-300' }] }
  ],
  'Hero.jsx': [
    { num: 1, tokens: [{ text: 'const ', cls: 'text-pink-400' }, { text: 'stats ', cls: 'text-sky-300' }, { text: '= {', cls: 'text-slate-300' }] },
    { num: 2, tokens: [{ text: '  developers: ', cls: 'text-sky-300' }, { text: "'100M+'", cls: 'text-amber-300' }, { text: ',', cls: 'text-slate-400' }] },
    { num: 3, tokens: [{ text: '  organizations: ', cls: 'text-sky-300' }, { text: "'4M+'", cls: 'text-amber-300' }, { text: ',', cls: 'text-slate-400' }] },
    { num: 4, tokens: [{ text: '  repositories: ', cls: 'text-sky-300' }, { text: "'420M+'", cls: 'text-amber-300' }] },
    { num: 5, tokens: [{ text: '};', cls: 'text-slate-300' }] },
    { num: 6, tokens: [] },
    { num: 7, tokens: [{ text: 'export const ', cls: 'text-pink-400' }, { text: 'Hero ', cls: 'text-purple-300' }, { text: '= () => <', cls: 'text-slate-300' }, { text: 'Canvas ', cls: 'text-emerald-400' }, { text: 'data', cls: 'text-sky-300' }, { text: '={stats} />;', cls: 'text-slate-300' }] }
  ]
};

const LIVE_COMMITS = [
  { user: 'elena-dev', repo: 'vercel/next.js', msg: 'perf: optimize edge middleware routing', city: 'Berlin' },
  { user: 'kenji-t', repo: 'facebook/react', msg: 'fix: concurrent transition scheduler', city: 'Tokyo' },
  { user: 'priya-ml', repo: 'pytorch/pytorch', msg: 'feat: flash attention kernel speedup', city: 'Bengaluru' },
  { user: 'marcus-io', repo: 'tailwindlabs/tailwindcss', msg: 'chore: update oxide color tokens', city: 'San Francisco' },
  { user: 'sofia-rs', repo: 'rust-lang/rust', msg: 'refactor: borrow checker diagnostics', city: 'São Paulo' }
];

const SEARCH_ITEMS = [
  { title: 'facebook/react', type: 'Repository', stars: '232k' },
  { title: 'vercel/next.js', type: 'Repository', stars: '129k' },
  { title: 'microsoft/vscode', type: 'Repository', stars: '167k' },
  { title: 'GitHub Copilot Enterprise', type: 'Product', stars: 'AI' },
  { title: 'GitHub Actions Documentation', type: 'Docs', stars: 'CI/CD' },
  { title: 'CodeQL Security Scanning', type: 'Security', stars: 'SAST' }
];

const InteractiveGlobe = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let rotation = 0;

    const dots = [];
    const numDots = 240;
    for (let i = 0; i < numDots; i++) {
      const phi = Math.acos(-1 + (2 * i) / numDots);
      const theta = Math.sqrt(numDots * Math.PI) * phi;
      dots.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.cos(phi),
        z: Math.sin(theta) * Math.sin(phi)
      });
    }

    const arcs = [
      { from: 15, to: 88, progress: 0, speed: 0.008, color: '#a855f7' },
      { from: 42, to: 165, progress: 0.35, speed: 0.007, color: '#38bdf8' },
      { from: 110, to: 210, progress: 0.7, speed: 0.009, color: '#34d399' },
      { from: 195, to: 30, progress: 0.2, speed: 0.006, color: '#818cf8' }
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const project = (pt, cx, cy, radius, rot) => {
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const x = pt.x * cosR - pt.z * sinR;
      const z = pt.x * sinR + pt.z * cosR;
      const y = pt.y;
      const scale = 2.4 / (2.4 - z * 0.65);
      return {
        x: cx + x * radius * scale,
        y: cy + y * radius * scale,
        z,
        scale
      };
    };

    const render = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.38;

      ctx.clearRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(cx, cy, radius * 0.2, cx, cy, radius * 1.35);
      glow.addColorStop(0, 'rgba(99, 102, 241, 0.24)');
      glow.addColorStop(0.55, 'rgba(139, 92, 246, 0.12)');
      glow.addColorStop(1, 'rgba(13, 17, 23, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < dots.length; i++) {
        const p = project(dots[i], cx, cy, radius, rotation);
        if (p.z > -0.35) {
          const alpha = Math.max(0.12, (p.z + 1) / 2);
          ctx.fillStyle = i % 11 === 0 ? `rgba(56, 189, 248, ${alpha})` : `rgba(196, 181, 253, ${alpha * 0.7})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, i % 11 === 0 ? 2.1 : 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      arcs.forEach((arc) => {
        arc.progress = (arc.progress + arc.speed) % 1;
        const p1 = project(dots[arc.from], cx, cy, radius, rotation);
        const p2 = project(dots[arc.to], cx, cy, radius, rotation);
        if (p1.z > -0.2 && p2.z > -0.2) {
          const mx = (p1.x + p2.x) / 2;
          const my = (p1.y + p2.y) / 2 - radius * 0.35;

          ctx.strokeStyle = arc.color;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.quadraticCurveTo(mx, my, p2.x, p2.y);
          ctx.stroke();

          const t = arc.progress;
          const bx = (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * mx + t * t * p2.x;
          const by = (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * my + t * t * p2.y;
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(bx, by, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
      rotation += 0.004;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default function App() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [authModal, setAuthModal] = useState(null);
  const [heroEmail, setHeroEmail] = useState('');
  const [activeCodeTab, setActiveCodeTab] = useState('App.jsx');
  const [commitIdx, setCommitIdx] = useState(0);
  const [activeFeature, setActiveFeature] = useState('productivity');
  const [copilotAccepted, setCopilotAccepted] = useState(false);
  const [prApproved, setPrApproved] = useState(false);
  const [alertFixed, setAlertFixed] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setAuthModal(null);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCommitIdx((prev) => (prev + 1) % LIVE_COMMITS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  const filteredSearch = SEARCH_ITEMS.filter(
    (item) =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleHeroSignup = (e) => {
    e.preventDefault();
    setAuthModal({ mode: 'signup', email: heroEmail });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast(`Subscribed ${newsletterEmail} to The GitHub Insider!`);
    setNewsletterEmail('');
  };

  const activeCommit = LIVE_COMMITS[commitIdx];

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 font-sans selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden">
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#161b22] border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-xl shadow-2xl shadow-black/60 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <header
        className="sticky top-0 z-40 bg-[#0d1117]/85 backdrop-blur-md border-b border-slate-800/80"
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a
              href="#top"
              className="text-white hover:text-slate-300 transition-colors flex items-center gap-2"
              aria-label="GitHub Home"
            >
              <OctocatLogo className="w-8 h-8" />
            </a>

            <nav className="hidden lg:flex items-center gap-1">
              {Object.keys(NAV_DROPDOWNS).map((menu) => (
                <div
                  key={menu}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(menu)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(openDropdown === menu ? null : menu)}
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-200 hover:text-white rounded-md transition-colors"
                  >
                    {menu}
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                        openDropdown === menu ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openDropdown === menu && (
                    <div className="absolute left-0 top-full pt-2 w-72">
                      <div className="bg-[#161b22] border border-slate-700/80 rounded-xl shadow-2xl shadow-black/60 p-2 space-y-1">
                        {NAV_DROPDOWNS[menu].map((item) => {
                          const Icon = item.icon;
                          return (
                            <button
                              key={item.name}
                              type="button"
                              onClick={() => {
                                setOpenDropdown(null);
                                showToast(`Exploring ${item.name}`);
                              }}
                              className="w-full flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-800/80 text-left transition-colors group"
                            >
                              <Icon className="w-5 h-5 text-slate-400 group-hover:text-purple-400 mt-0.5 shrink-0" />
                              <div>
                                <div className="text-sm font-semibold text-white group-hover:text-purple-300">
                                  {item.name}
                                </div>
                                <div className="text-xs text-slate-400">{item.desc}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() => showToast('Viewing GitHub Enterprise plans')}
                className="px-3 py-2 text-sm font-medium text-slate-200 hover:text-white rounded-md transition-colors"
              >
                Enterprise
              </button>
              <button
                type="button"
                onClick={() => showToast('Viewing GitHub Pricing')}
                className="px-3 py-2 text-sm font-medium text-slate-200 hover:text-white rounded-md transition-colors"
              >
                Pricing
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center justify-between gap-3 w-56 md:w-64 px-3 py-1.5 text-sm text-slate-400 bg-[#161b22] hover:bg-[#1c2128] border border-slate-700/80 rounded-lg transition-colors"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="w-4 h-4 text-slate-400" />
                <span>Search or jump to...</span>
              </span>
              <kbd className="px-1.5 py-0.5 text-xs font-mono text-slate-400 bg-[#0d1117] border border-slate-700 rounded">
                /
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="sm:hidden p-2 text-slate-300 hover:text-white rounded-lg border border-slate-800"
              aria-label="Open search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setAuthModal({ mode: 'signin', email: '' })}
              className="hidden sm:inline-flex px-3 py-1.5 text-sm font-medium text-slate-200 hover:text-white transition-colors"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={() => setAuthModal({ mode: 'signup', email: '' })}
              className="px-3.5 py-1.5 text-sm font-medium text-white border border-slate-600 hover:border-slate-400 rounded-lg transition-colors"
            >
              Sign up
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#161b22] border-b border-slate-800 px-4 py-4 space-y-3">
            {Object.keys(NAV_DROPDOWNS).map((menu) => (
              <div key={menu} className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-2">
                  {menu}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                  {NAV_DROPDOWNS[menu].map((item) => (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        showToast(`Exploring ${item.name}`);
                      }}
                      className="text-left px-2 py-2 text-sm text-slate-200 hover:bg-slate-800 rounded-lg"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="pt-2 border-t border-slate-800 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthModal({ mode: 'signin', email: '' });
                }}
                className="flex-1 py-2 text-sm font-medium text-white bg-slate-800 rounded-lg"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthModal({ mode: 'signup', email: '' });
                }}
                className="flex-1 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg"
              >
                Sign up
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        <section className="relative pt-14 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-purple-600/20 blur-[120px]" />
            <div className="absolute top-24 right-0 w-[480px] h-[480px] rounded-full bg-blue-600/15 blur-[130px]" />
            <div className="absolute bottom-0 left-1/3 w-[400px] h-[300px] rounded-full bg-emerald-500/10 blur-[120px]" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-8">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#161b22]/90 border border-slate-700/80 text-xs sm:text-sm text-slate-300 shadow-lg">
                  <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
                  <span>GitHub Copilot Workspace is now available</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                </div>

                <div className="space-y-5">
                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.05]">
                    Let’s build from here
                  </h1>
                  <p className="text-lg sm:text-xl text-slate-400 max-w-xl leading-relaxed">
                    The world’s leading AI-powered developer platform. Build, scale, and deliver secure software on a single, collaborative platform.
                  </p>
                </div>

                <form
                  onSubmit={handleHeroSignup}
                  className="flex flex-col sm:flex-row gap-3 max-w-xl"
                >
                  <div className="flex-1 flex flex-col sm:flex-row bg-[#161b22] border border-slate-700 rounded-xl p-1 focus-within:border-purple-500 transition-colors">
                    <input
                      type="email"
                      value={heroEmail}
                      onChange={(e) => setHeroEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold rounded-lg shadow-lg shadow-purple-900/40 transition-all cursor-pointer whitespace-nowrap"
                    >
                      Sign up for GitHub
                    </button>
                  </div>
                </form>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setAuthModal({ mode: 'enterprise', email: heroEmail })}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-transparent hover:bg-slate-800/70 border border-purple-500/60 hover:border-purple-400 rounded-xl transition-all"
                  >
                    Start a free enterprise trial
                    <ArrowRight className="w-4 h-4 text-purple-400" />
                  </button>
                  <span className="text-xs text-slate-500">
                    Free for individuals & open source.
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="relative h-[380px] sm:h-[440px] rounded-2xl border border-slate-800/90 bg-[#0d1117]/70 backdrop-blur-sm overflow-hidden shadow-2xl shadow-purple-950/30">
                  <InteractiveGlobe />

                  <div className="absolute top-4 left-4 right-4 sm:right-auto sm:w-80 bg-[#161b22]/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-3 shadow-xl">
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                      <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                        <GitCommit className="w-3.5 h-3.5" />
                        Live Commit • {activeCommit.city}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">just now</span>
                    </div>
                    <div className="text-xs font-mono text-white truncate">
                      <span className="text-purple-400">{activeCommit.user}</span>{' '}
                      <span className="text-slate-500">pushed to</span>{' '}
                      <span className="text-sky-300">{activeCommit.repo}</span>
                    </div>
                    <div className="text-xs text-slate-400 truncate mt-0.5">
                      {activeCommit.msg}
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 bg-[#161b22]/95 backdrop-blur-md border border-slate-700/90 rounded-xl overflow-hidden shadow-2xl">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#0d1117] border-b border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>
                      <div className="flex items-center gap-1">
                        {Object.keys(CODE_SNIPPETS).map((tab) => (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => setActiveCodeTab(tab)}
                            className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors ${
                              activeCodeTab === tab
                                ? 'bg-slate-800 text-white border border-slate-700'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="p-3 font-mono text-xs overflow-x-auto max-h-44">
                      {CODE_SNIPPETS[activeCodeTab].map((line) => (
                        <div key={line.num} className="flex gap-3 leading-5">
                          <span className="w-5 text-right text-slate-600 select-none shrink-0">
                            {line.num}
                          </span>
                          <span className="whitespace-pre">
                            {line.tokens.map((tok, i) => (
                              <span key={i} className={tok.cls}>
                                {tok.text}
                              </span>
                            ))}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800/80 bg-[#161b22]/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left pb-10 border-b border-slate-800/80">
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  100M+
                </div>
                <div className="text-sm text-slate-400 mt-1">Developers building together</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  4M+
                </div>
                <div className="text-sm text-slate-400 mt-1">Organizations worldwide</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  420M+
                </div>
                <div className="text-sm text-slate-400 mt-1">Repositories hosted on GitHub</div>
              </div>
            </div>

            <div className="pt-8">
              <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold text-center mb-6">
                Trusted by the world’s leading organizations
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center text-slate-400 font-bold text-lg tracking-tight opacity-80">
                <span className="hover:text-white transition-colors">stripe</span>
                <span className="hover:text-white transition-colors">Mercedes-Benz</span>
                <span className="hover:text-white transition-colors">P&amp;G</span>
                <span className="hover:text-white transition-colors">TELUS</span>
                <span className="hover:text-white transition-colors">KPMG</span>
                <span className="hover:text-white transition-colors">Pinterest</span>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Accelerate every step of the software lifecycle
              </h2>
              <p className="text-slate-400 mt-3 text-base sm:text-lg">
                Switch between core platform pillars to preview how GitHub unites AI coding, collaboration, and security.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              <button
                type="button"
                onClick={() => setActiveFeature('productivity')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  activeFeature === 'productivity'
                    ? 'bg-emerald-500/15 border-emerald-500/60 text-emerald-300 shadow-lg shadow-emerald-950/40'
                    : 'bg-[#161b22] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Productivity &amp; Copilot
              </button>

              <button
                type="button"
                onClick={() => setActiveFeature('collaboration')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  activeFeature === 'collaboration'
                    ? 'bg-purple-500/15 border-purple-500/60 text-purple-300 shadow-lg shadow-purple-950/40'
                    : 'bg-[#161b22] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <GitPullRequest className="w-4 h-4" />
                Collaboration &amp; PRs
              </button>

              <button
                type="button"
                onClick={() => setActiveFeature('security')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  activeFeature === 'security'
                    ? 'bg-sky-500/15 border-sky-500/60 text-sky-300 shadow-lg shadow-sky-950/40'
                    : 'bg-[#161b22] border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                Application Security
              </button>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#161b22]/80 overflow-hidden shadow-2xl">
              {activeFeature === 'productivity' && (
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        <Sparkles className="w-3.5 h-3.5" />
                        GitHub Copilot
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white">
                        Code up to 55% faster with your AI pair programmer
                      </h3>
                      <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                        Get real-time inline completions, multi-file edits, and unit test generation right inside your IDE.
                      </p>
                    </div>
                    <div className="pt-8">
                      <button
                        type="button"
                        onClick={() => setCopilotAccepted(!copilotAccepted)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
                      >
                        {copilotAccepted ? 'Reset Copilot Suggestion' : 'Accept AI Suggestion (Tab)'}
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#0d1117] p-6 sm:p-8 font-mono text-xs sm:text-sm">
                    <div className="flex items-center justify-between text-slate-400 pb-4 mb-4 border-b border-slate-800">
                      <span className="flex items-center gap-2">
                        <Code2 className="w-4 h-4 text-emerald-400" />
                        rateLimiter.ts
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        Copilot Active
                      </span>
                    </div>
                    <div className="space-y-1.5 leading-6 overflow-x-auto">
                      <div>
                        <span className="text-pink-400">export function </span>
                        <span className="text-purple-300">createRateLimiter</span>
                        <span className="text-slate-300">(maxRequests: number) {'{'}</span>
                      </div>
                      <div className="pl-4 text-slate-300">
                        const hits = <span className="text-pink-400">new</span> <span className="text-sky-300">Map</span>&lt;string, number&gt;();
                      </div>
                      <div
                        className={`pl-4 rounded-md px-2 py-1 transition-all ${
                          copilotAccepted
                            ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/30'
                            : 'text-slate-500 italic bg-slate-800/40 border border-dashed border-slate-700'
                        }`}
                      >
                        <div>return (ip: string) =&gt; {'{'}</div>
                        <div className="pl-4">const count = (hits.get(ip) ?? 0) + 1;</div>
                        <div className="pl-4">hits.set(ip, count);</div>
                        <div className="pl-4">return count &lt;= maxRequests;</div>
                        <div>{'};'}</div>
                      </div>
                      <div className="text-slate-300">{'}'}</div>
                    </div>
                  </div>
                </div>
              )}

              {activeFeature === 'collaboration' && (
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-purple-400">
                        <GitPullRequest className="w-3.5 h-3.5" />
                        Issues &amp; Pull Requests
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white">
                        Ship with confidence using structured code reviews
                      </h3>
                      <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                        Review diffs, run automated CI checks, and merge cleanly with branch protection rules.
                      </p>
                    </div>
                    <div className="pt-8">
                      <button
                        type="button"
                        onClick={() => {
                          setPrApproved(!prApproved);
                          if (!prApproved) showToast('Pull request #1428 approved and ready to merge!');
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-colors"
                      >
                        {prApproved ? 'Revert Approval' : 'Approve & Merge PR #1428'}
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#0d1117] p-6 sm:p-8 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-800">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            prApproved
                              ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                          }`}
                        >
                          <GitPullRequest className="w-3.5 h-3.5" />
                          {prApproved ? 'Merged' : 'Open'}
                        </span>
                        <span className="font-semibold text-white text-sm sm:text-base">
                          feat: add WebGPU shader pipeline #1428
                        </span>
                      </div>
                      <span className="text-xs font-mono text-emerald-400">+284 −41</span>
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#161b22] border border-slate-800">
                        <span className="flex items-center gap-2 text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          CI / Unit &amp; Integration Tests
                        </span>
                        <span className="text-xs text-slate-400">Passed in 1m 14s</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#161b22] border border-slate-800">
                        <span className="flex items-center gap-2 text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          CodeQL Security Analysis
                        </span>
                        <span className="text-xs text-slate-400">0 vulnerabilities</span>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#161b22] border border-slate-800">
                        <span className="flex items-center gap-2 text-slate-200">
                          <MessageSquare className="w-4 h-4 text-purple-400" />
                          Review status
                        </span>
                        <span className="text-xs font-medium text-purple-300">
                          {prApproved ? '2/2 Approvals • Merged' : '1/2 Approvals'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeFeature === 'security' && (
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-800">
                    <div className="space-y-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-400">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        GitHub Advanced Security
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white">
                        Find and autofix vulnerabilities before they ship
                      </h3>
                      <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                        Secret scanning, Dependabot alerts, and Copilot Autofix keep your supply chain protected automatically.
                      </p>
                    </div>
                    <div className="pt-8">
                      <button
                        type="button"
                        onClick={() => {
                          setAlertFixed(!alertFixed);
                          if (!alertFixed) showToast('Applied Copilot Autofix patch for SQL Injection alert');
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-colors"
                      >
                        {alertFixed ? 'Reopen Security Alert' : 'Apply Copilot Autofix'}
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 bg-[#0d1117] p-6 sm:p-8 space-y-4">
                    <div className="p-4 rounded-xl border border-slate-800 bg-[#161b22]">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          {alertFixed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
                          )}
                          <div>
                            <div className="text-sm font-semibold text-white">
                              {alertFixed
                                ? 'Resolved: Parameterized SQL Query Applied'
                                : 'High Severity: Unsanitized SQL query parameter'}
                            </div>
                            <div className="text-xs text-slate-400 mt-1 font-mono">
                              src/api/users.ts • Line 42 • CodeQL
                            </div>
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-semibold ${
                            alertFixed
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {alertFixed ? 'Fixed' : 'High'}
                        </span>
                      </div>

                      <div className="mt-4 p-3 rounded-lg bg-[#0d1117] font-mono text-xs overflow-x-auto space-y-1">
                        {!alertFixed ? (
                          <div className="text-rose-400">
                            - db.query(`SELECT * FROM users WHERE id = ${'${req.params.id}'}`);
                          </div>
                        ) : (
                          <div className="text-emerald-400">
                            + db.query('SELECT * FROM users WHERE id = $1', [req.params.id]);
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#0d1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5 text-white font-bold text-xl">
                <OctocatLogo className="w-7 h-7" />
                <span>GitHub</span>
              </div>
              <p className="text-sm font-semibold text-white">
                Subscribe to our developer newsletter
              </p>
              <p className="text-xs text-slate-400 leading-relaxed">
                Get tips, technical guides, and best practices. Twice a month. Right in your inbox.
              </p>
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="flex-1 bg-[#161b22] border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-semibold text-white bg-[#161b22] hover:bg-slate-800 border border-slate-600 rounded-lg transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
              {[
                { title: 'Product', links: ['Features', 'Enterprise', 'Copilot', 'Security', 'Pricing'] },
                { title: 'Platform', links: ['Developer API', 'Partners', 'Electron', 'GitHub Desktop'] },
                { title: 'Support', links: ['Docs', 'Community Forum', 'Skills', 'Status'] },
                { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Social Impact'] }
              ].map((col) => (
                <div key={col.title} className="space-y-3">
                  <h4 className="font-semibold text-slate-200">{col.title}</h4>
                  <ul className="space-y-2 text-slate-400">
                    {col.links.map((link) => (
                      <li key={link}>
                        <button
                          type="button"
                          onClick={() => showToast(`Opening ${link}`)}
                          className="hover:text-purple-400 transition-colors text-left"
                        >
                          {link}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              <span>© {new Date().getFullYear()} GitHub, Inc.</span>
              <button type="button" onClick={() => showToast('Terms of Service')} className="hover:text-slate-300">
                Terms
              </button>
              <button type="button" onClick={() => showToast('Privacy Statement')} className="hover:text-slate-300">
                Privacy
              </button>
              <button type="button" onClick={() => showToast('Site Map')} className="hover:text-slate-300">
                Site Map
              </button>
            </div>
            <div className="text-slate-500">Built with React &amp; Tailwind CSS</div>
          </div>
        </div>
      </footer>

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-[#161b22] border border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repositories, docs, or products..."
                className="flex-1 bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2 max-h-80 overflow-y-auto">
              {filteredSearch.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-400">
                  No results found for "{searchQuery}"
                </div>
              ) : (
                filteredSearch.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                      showToast(`Jumped to ${item.title}`);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-800/80 text-left transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <Command className="w-4 h-4 text-purple-400" />
                      <div>
                        <div className="text-sm font-medium text-white">{item.title}</div>
                        <div className="text-xs text-slate-400">{item.type}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-[#0d1117] px-2 py-0.5 rounded border border-slate-800">
                      {item.stars}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {authModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setAuthModal(null)}
        >
          <div
            className="w-full max-w-md bg-[#161b22] border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <OctocatLogo className="w-7 h-7 text-white" />
                <h3 className="text-lg font-bold text-white">
                  {authModal.mode === 'signin'
                    ? 'Sign in to GitHub'
                    : authModal.mode === 'enterprise'
                    ? 'Start Enterprise Trial'
                    : 'Create your GitHub account'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAuthModal(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const action =
                  authModal.mode === 'signin'
                    ? 'Signed in successfully!'
                    : authModal.mode === 'enterprise'
                    ? 'Enterprise trial activated!'
                    : 'Welcome to GitHub! Account created.';
                setAuthModal(null);
                showToast(action);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  defaultValue={authModal.email}
                  placeholder="developer@example.com"
                  className="w-full bg-[#0d1117] border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-[#0d1117] border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-semibold shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                {authModal.mode === 'signin'
                  ? 'Sign in'
                  : authModal.mode === 'enterprise'
                  ? 'Start 30-day free trial'
                  : 'Create account'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}