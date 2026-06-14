import Link from 'next/link';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import { motion } from 'framer-motion';

function TrendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-8 w-8">
      <path d="M4 16.5V20h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 15.5 11 11l3 3 5-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 7h1.5V8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-8 w-8">
      <path d="M10 7V6a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 9h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function PublicationsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M7 4h8l4 4v12H7z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M15 4v4h4" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 12h6M9 15h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ResearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M12 3a7 7 0 1 0 7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 10 8 21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M10.5 7.5h1.1a1.4 1.4 0 0 1 1.4 1.4v1.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlacementIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M4 19V5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M4 19h16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M7 15.5 11 11l3 3 5-7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DomainsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M12 3a7 7 0 1 0 7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 10a7 7 0 0 1-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M12 10a7 7 0 0 0 0 14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" opacity="0.85" />
    </svg>
  );
}

export default function AnalyticsHub() {
  const analyticsCards = [
    {
      title: 'Research Trend Analysis',
      description: 'Explore emerging research domains, publication trends, and academic growth patterns.',
      href: '/analytics/trends',
      icon: '📈',
      color: 'from-blue-600 to-indigo-600',
    },
    {
      title: 'Placement Prediction',
      description: 'Analyze placement trends and predict career outcomes for graduates.',
      href: '/analytics/placement',
      icon: '💼',
      color: 'from-emerald-600 to-teal-600',
    },

    {
      title: 'Career Recommendation Engine',
      description: 'Analyze skills, discover internships, identify skill gaps, and measure placement readiness.',
      href: '/recommendation',
      icon: '🎯',
      color: 'from-blue-600 to-purple-600',
    },
    {
      title: 'Achievements Hub',
      description: 'Track student achievements, awards, certifications, and academic accomplishments.',
      href: '/achievements',
      icon: '🏆',
      color: 'from-amber-600 to-orange-600',
    },
    {
      title: 'Portfolio Generator',
      description: 'Generate Ready to use portfolios using templates.',
      href: '/portfolio',
      icon: '📁',
      color: 'from-violet-600 to-fuchsia-600',
},
  ];

  const kpiCards = [
    { label: 'Total Publications', value: '1,284', icon: PublicationsIcon, delta: '+12.5% from last year' },
    { label: 'Active Researchers', value: '156', icon: ResearchIcon, delta: '+8.3% from last year' },
    { label: 'Placement Rate', value: '92.4%', icon: PlacementIcon, delta: '+3.7% from last year' },
    { label: 'Research Domains', value: '24', icon: DomainsIcon, delta: '+2 new domains' },
  ];

  const moduleIcons = [TrendIcon, BriefcaseIcon];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="analytics-shell min-h-screen relative overflow-hidden bg-[#050B1F] text-white selection:bg-blue-500 selection:text-white">
      <div className="analytics-bg-glow absolute inset-0 pointer-events-none" />

      <Head>
        <title>Research Analytics Hub</title>
        <meta name="description" content="AI-powered insights into research trends, publications, placements, and academic growth." />
      </Head>

      <Navbar />

      <main className="relative z-10 pt-20 md:pt-24">
        {/* Header Section */}
        <section className="px-4 pt-4 pb-6 sm:px-6 lg:px-8 md:py-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/5 px-3.5 py-2 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-cyan-300">Analytics Module Live</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-6 text-4xl sm:text-5xl md:text-[3.5rem] font-black leading-tight tracking-tight text-white"
            >
              Analytics Hub
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed"
            >
              Advanced insights and predictive analytics for research excellence and strategic decision making.
            </motion.p>
          </div>
        </section>

        {/* KPI Cards Section */}
        <section className="px-4 pb-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {kpiCards.map((kpi, idx) => {
                const Icon = kpi.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={cardVariants}
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900/40 to-slate-950/60 border border-cyan-500/20 p-5 shadow-xl hover:shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-cyan-500/40 hover:from-slate-900/60 hover:to-slate-950/80"
                    style={{
                      boxShadow: '0 0 20px rgba(34, 211, 238, 0.1), 0 0 40px rgba(79, 124, 255, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-cyan-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <div className="relative z-10 flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{kpi.label}</p>
                        <p className="mt-2 text-3xl sm:text-4xl font-black text-white tracking-tight">{kpi.value}</p>
                        <p className="mt-2 text-xs text-cyan-300 font-medium">{kpi.delta}</p>
                      </div>

                      <div className="ml-2 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-600/60 to-blue-700/50 border border-cyan-400/40 text-white shadow-lg">
                        <Icon />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Analytics Modules Section */}
        <section className="px-4 pb-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-120px' }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {analyticsCards.map((card, idx) => {
                const ModuleIcon = moduleIcons[idx] || TrendIcon;
                return (
                  <motion.div key={idx} variants={cardVariants} className="w-full">
                    <Link href={card.href}>
                      <motion.div
                        whileHover={{ y: -6 }}
                        transition={{ duration: 0.3 }}
                        className="group relative h-[480px] overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/50 via-slate-950/60 to-slate-1000/70 border border-cyan-500/25 shadow-2xl hover:shadow-4xl backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/50"
                        style={{
                          boxShadow: '0 0 30px rgba(34, 211, 238, 0.12), 0 0 60px rgba(79, 124, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
                        }}
                      >
                        {/* Inner glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-b from-cyan-600/8 via-transparent to-purple-600/8 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10 h-full flex flex-col p-8">
                          {/* Icon Container */}
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-600/40 to-blue-700/30 border border-cyan-500/40 text-white shadow-xl">
                            <ModuleIcon />
                          </div>

                          {/* Content */}
                          <div className="mt-12 flex-1">
                            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                              {card.title}
                            </h3>
                            <p className="mt-4 text-base text-slate-300 leading-relaxed">
                              {card.description}
                            </p>
                          </div>

                          {/* Explore Button */}
                          <div className="mt-8">
                            <div className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-cyan-500/30 bg-cyan-600/10 hover:bg-cyan-600/20 text-cyan-300 text-sm font-bold uppercase tracking-wide transition-all duration-300 group-hover:border-cyan-500/60">
                              Explore
                              <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        .analytics-shell {
          background: linear-gradient(
            180deg,
            #050B1F 0%,
            #0a1838 35%,
            #0f1f48 60%,
            #050B1F 100%
          );
        }

        .analytics-bg-glow {
          background: 
            radial-gradient(circle at 20% 15%, rgba(34, 211, 238, 0.15) 0%, transparent 25%),
            radial-gradient(circle at 85% 25%, rgba(109, 93, 246, 0.12) 0%, transparent 24%),
            radial-gradient(circle at 50% 95%, rgba(79, 124, 255, 0.08) 0%, transparent 28%);
          animation: glowShift 8s ease-in-out infinite;
        }

        @keyframes glowShift {
          0%, 100% {
            background: 
              radial-gradient(circle at 20% 15%, rgba(34, 211, 238, 0.15) 0%, transparent 25%),
              radial-gradient(circle at 85% 25%, rgba(109, 93, 246, 0.12) 0%, transparent 24%),
              radial-gradient(circle at 50% 95%, rgba(79, 124, 255, 0.08) 0%, transparent 28%);
          }
          50% {
            background: 
              radial-gradient(circle at 25% 20%, rgba(34, 211, 238, 0.18) 0%, transparent 27%),
              radial-gradient(circle at 80% 30%, rgba(109, 93, 246, 0.14) 0%, transparent 26%),
              radial-gradient(circle at 48% 90%, rgba(79, 124, 255, 0.1) 0%, transparent 30%);
          }
        }
      `}</style>
    </div>
  );
}
