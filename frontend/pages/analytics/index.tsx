import Link from 'next/link';
import Head from 'next/head';
import Navbar from '../../components/Navbar';
import { motion } from 'framer-motion';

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
      title: 'Salary Analysis',
      description: 'Examine salary trends and compensation patterns across departments.',
      href: '/analytics/salary',
      icon: '💰',
      color: 'from-pink-600 to-orange-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors selection:bg-blue-600 selection:text-white">
      <Head>
        <title>Research Analytics Hub</title>
        <meta name="description" content="AI-powered insights into research trends, publications, placements, and academic growth." />
      </Head>

      <Navbar />

      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -ml-24 -mb-24"></div>
          </div>

          <div className="max-w-7xl mx-auto relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">Analytics Module Live</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-6 leading-[0.9]"
            >
              Research <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 italic">
                Analytics Hub
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed mb-12"
            >
              AI-powered insights into research trends, publications, placements, and academic growth.
            </motion.p>
          </div>
        </section>

        {/* Analytics Cards Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {analyticsCards.map((card, idx) => (
              <motion.div key={idx} variants={cardVariants}>
                <Link href={card.href}>
                  <motion.div
                    whileHover={{ y: -8, boxShadow: '0 32px 64px -16px rgba(0,0,0,0.1)' }}
                    transition={{ duration: 0.3 }}
                    className="h-full p-8 rounded-[36px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
                  >
                    <div className="flex flex-col h-full">
                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center text-4xl mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                        {card.icon}
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {card.title}
                      </h3>

                      {/* Description */}
                      <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed flex-grow mb-6">
                        {card.description}
                      </p>

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-black text-[10px] uppercase tracking-widest group-hover:gap-3 transition-all">
                        Explore
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-slate-900 dark:bg-slate-950 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
                Powerful Analytics Features
              </h2>
              <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
                Comprehensive data-driven insights to understand research patterns and trends.
              </p>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                { icon: '📊', title: 'Trend Analysis', desc: 'Track emerging research domains' },
                { icon: '🔮', title: 'Predictions', desc: 'Forecast placement and career outcomes' },
                { icon: '💡', title: 'Insights', desc: 'AI-powered research recommendations' },
                { icon: '📈', title: 'Growth Metrics', desc: 'Monitor academic institutional growth' },
                { icon: '🎯', title: 'Salary Intelligence', desc: 'Compensation and benefit analysis' },
                { icon: '🔗', title: 'Integration', desc: 'Seamlessly integrated with ecosystem' },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-all group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-125 transition-transform">{feature.icon}</div>
                  <h4 className="text-lg font-black text-white mb-2">{feature.title}</h4>
                  <p className="text-slate-400 font-medium">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
