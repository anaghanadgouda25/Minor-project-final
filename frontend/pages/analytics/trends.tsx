'use client';

import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import type { NextPage } from 'next';
import {
  LineChart,
  BarChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';

// TypeScript Interfaces
interface YearTrend {
  year: number;
  [key: string]: number;
}

interface TopEmergingDomain {
  domain: string;
  papers: number;
}

interface Insight {
  type: string;
  title: string;
  description: string;
  value: number;
  icon: string;
}

interface Recommendation {
  rank: number;
  domain: string;
  reason: string;
  marketValue: string;
  skillsToLearn: string[];
}

interface TrendingData {
  yearWiseTrends: YearTrend[];
  domainCounts: Record<string, number>;
  growthPercentages: Record<string, number>;
  topEmergingDomains: TopEmergingDomain[];
  insights: Insight[];
  recommendations: Recommendation[];
  totalPapersAnalyzed: number;
  yearsSpanned: string;
}

interface ApiResponse {
  success: boolean;
  data: TrendingData;
  error?: string;
}

// Color Palette - Dark Blue Research Portal Theme
const COLORS = {
  primary: '#0A1931',
  secondary: '#1A3D63',
  tertiary: '#4A7FA7',
  accent: '#B3CFE5',
  light: '#F6FAFD',
};

const CHART_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

const TrendsPage: NextPage = () => {
  const [loading, setLoading] = useState(true);
  const [trendingData, setTrendingData] = useState<TrendingData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTrendingData();
  }, []);

  const fetchTrendingData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('http://localhost:5000/api/analytics/paper-trends');

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (result.success && result.data) {
        setTrendingData(result.data);
      } else {
        setError(result.error || 'Failed to load trending data');
      }
    } catch (err: any) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError('Error connecting to server: ' + errorMessage);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        style={{ backgroundColor: COLORS.primary }}
      >
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"
          ></motion.div>
          <p style={{ color: COLORS.light }} className="text-lg">
            Loading Research Trends...
          </p>
        </div>
      </div>
    );
  }

  if (error || !trendingData) {
    return (
      <div
        className="flex items-center justify-center min-h-screen"
        style={{ backgroundColor: COLORS.primary }}
      >
        <div className="rounded-lg p-6 max-w-md" style={{ backgroundColor: COLORS.secondary }}>
          <p style={{ color: '#FCA5A5' }} className="font-semibold text-lg">
            Error: {error || 'Failed to load data'}
          </p>
        </div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <>
      <Head>
        <title>Research Trends Dashboard</title>
        <meta name="description" content="Comprehensive analysis of academic research trends and emerging domains" />
      </Head>

      <div style={{ backgroundColor: COLORS.primary }} className="min-h-screen pt-32">
        <Navbar />
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white p-8 shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${COLORS.secondary}, ${COLORS.tertiary})`,
          }}
        >
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl font-bold mb-3">📊 Research Trend Dashboard</h1>
            <p style={{ color: COLORS.light }} className="text-lg opacity-90">
              Comprehensive analysis of academic research evolution and emerging domains
            </p>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto p-8 space-y-8">
          {/* Statistics Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <motion.div
              variants={itemVariants}
              className="rounded-lg p-6 text-white shadow-xl hover:shadow-2xl transition transform hover:scale-105"
              style={{ backgroundColor: COLORS.secondary }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p style={{ color: COLORS.accent }} className="text-sm font-semibold mb-2 uppercase tracking-wide">
                    Total Papers Analyzed
                  </p>
                  <p className="text-4xl font-bold">{trendingData.totalPapersAnalyzed.toLocaleString()}</p>
                </div>
                <span className="text-5xl">📄</span>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-lg p-6 text-white shadow-xl hover:shadow-2xl transition transform hover:scale-105"
              style={{ backgroundColor: COLORS.secondary }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p style={{ color: COLORS.accent }} className="text-sm font-semibold mb-2 uppercase tracking-wide">
                    Years Spanned
                  </p>
                  <p className="text-4xl font-bold">{trendingData.yearsSpanned}</p>
                </div>
                <span className="text-5xl">📅</span>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="rounded-lg p-6 text-white shadow-xl hover:shadow-2xl transition transform hover:scale-105"
              style={{ backgroundColor: COLORS.secondary }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p style={{ color: COLORS.accent }} className="text-sm font-semibold mb-2 uppercase tracking-wide">
                    Top Emerging Domain
                  </p>
                  <p className="text-2xl font-bold">
                    {trendingData.topEmergingDomains[0]?.domain || 'N/A'}
                  </p>
                </div>
                <span className="text-5xl">🎯</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Year-wise Trends Chart */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="rounded-lg p-6 shadow-xl"
            style={{ backgroundColor: COLORS.secondary }}
          >
            <h2 style={{ color: COLORS.light }} className="text-2xl font-bold mb-6">
              📈 Research Domain Growth Over Time
            </h2>
            <div className="space-y-3">
             {trendingData.yearWiseTrends.map((year) => (
             <div
               key={year.year}
                className="flex justify-between bg-slate-700 p-3 rounded"
               >
                <span>{year.year}</span>
               <span>AI/ML: {year["AI/ML"]}</span>
               <span>Cybersecurity: {year.Cybersecurity}</span>
               <span>Data Science: {year["Data Science"]}</span>
              </div>
              ))}
              </div>
            
              <LineChart data={trendingData.yearWiseTrends} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={COLORS.tertiary} />
                <XAxis dataKey="year" stroke={COLORS.accent} />
                <YAxis stroke={COLORS.accent} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: COLORS.primary,
                    border: `2px solid ${COLORS.tertiary}`,
                    borderRadius: '8px',
                    color: COLORS.light,
                  }}
                />
                <Legend wrapperStyle={{ color: COLORS.accent }} />
                <Line
                  type="monotone"
                  dataKey="AI/ML"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6', r: 5 }}
                  isAnimationActive={true}
                />
                <Line
                  type="monotone"
                  dataKey="Data Science"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  dot={{ fill: '#8b5cf6', r: 5 }}
                  isAnimationActive={true}
                />
                <Line
                  type="monotone"
                  dataKey="Cloud Computing"
                  stroke="#ec4899"
                  strokeWidth={2}
                  dot={{ fill: '#ec4899', r: 5 }}
                  isAnimationActive={true}
                />
                <Line
                  type="monotone"
                  dataKey="Cybersecurity"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ fill: '#f59e0b', r: 5 }}
                  isAnimationActive={true}
                />
                <Line
                  type="monotone"
                  dataKey="Blockchain"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: '#10b981', r: 5 }}
                  isAnimationActive={true}
                />
                <Line
                  type="monotone"
                  dataKey="IoT"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  dot={{ fill: '#06b6d4', r: 5 }}
                  isAnimationActive={true}
                />
              </LineChart>
            
          </motion.div>

          {/* Top Emerging Domains Chart */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="rounded-lg p-6 shadow-xl"
            style={{ backgroundColor: COLORS.secondary }}
          >
            <h2 style={{ color: COLORS.light }} className="text-2xl font-bold mb-6">
              🚀 Top Emerging Research Domains
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
           {trendingData.topEmergingDomains.map((domain) => (
            <div
           key={domain.rank}
           className="bg-slate-700 p-5 rounded-xl border border-slate-600"
           >
            <div className="flex justify-between items-center mb-3">
            <h3 className="text-xl font-bold text-white">
          #{domain.rank} {domain.domain}
           </h3>

           <span className="text-green-400 font-semibold">
           {domain.growth}% Growth
            </span>
          </div>

            <p className="text-slate-300">
           Research Papers: {domain.papers}
          </p>

          <div className="mt-3 w-full bg-slate-600 rounded-full h-3">
         <div
          className="bg-blue-500 h-3 rounded-full"
          style={{
            width: `${Math.min(domain.papers * 20, 100)}%`
          }}
        />
      </div>
    </div>
  ))}
</div>
            
              <BarChart
                data={trendingData.topEmergingDomains}
                margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={COLORS.tertiary} />
                <XAxis
                  dataKey="domain"
                  stroke={COLORS.accent}
                  angle={-45}
                  textAnchor="end"
                  height={100}
                />
                <YAxis stroke={COLORS.accent} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: COLORS.primary,
                    border: `2px solid ${COLORS.tertiary}`,
                    borderRadius: '8px',
                    color: COLORS.light,
                  }}
                />
                <Bar
                  dataKey="papers"
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                  isAnimationActive={true}
                />
              </BarChart>
            
          </motion.div>

          {/* Insights Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            <h2 style={{ color: COLORS.light }} className="text-2xl font-bold">
              💡 Key Insights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trendingData.insights.map((insight: Insight, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="rounded-lg p-6 shadow-xl border-l-4 hover:shadow-2xl transition"
                  style={{
                    backgroundColor: COLORS.secondary,
                    borderLeftColor: CHART_COLORS[idx % CHART_COLORS.length],
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p style={{ color: COLORS.accent }} className="text-sm font-semibold uppercase tracking-wide mb-1">
                        {insight.type}
                      </p>
                      <h3 style={{ color: COLORS.light }} className="text-xl font-bold">
                        {insight.title}
                      </h3>
                    </div>
                    <span className="text-4xl">{insight.icon}</span>
                  </div>
                  <p style={{ color: COLORS.accent }} className="mb-3 text-base leading-relaxed">
                    {insight.description}
                  </p>
                  <div className="pt-3 border-t border-opacity-20" style={{ borderTopColor: COLORS.accent }}>
                    <p style={{ color: COLORS.light }} className="text-3xl font-bold">
                      {insight.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recommendations Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <h2 style={{ color: COLORS.light }} className="text-2xl font-bold">
              ✨ Recommended Domains to Study
            </h2>
            <div className="space-y-4">
              {trendingData.recommendations.map((recommendation: Recommendation, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + idx * 0.1 }}
                  className="rounded-lg p-6 shadow-xl hover:shadow-2xl transition"
                  style={{ backgroundColor: COLORS.secondary }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
                      style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                    >
                      #{recommendation.rank}
                    </div>
                    <div className="flex-1">
                      <h3 style={{ color: COLORS.light }} className="text-xl font-bold mb-1">
                        {recommendation.domain}
                      </h3>
                      <p style={{ color: COLORS.accent }} className="text-sm font-semibold">
                        Market Value: {recommendation.marketValue}
                      </p>
                    </div>
                  </div>

                  <p style={{ color: COLORS.accent }} className="mb-4 leading-relaxed">
                    {recommendation.reason}
                  </p>

                  <div>
                    <p style={{ color: COLORS.light }} className="text-sm font-semibold mb-2 uppercase tracking-wide">
                      Skills to Learn:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {recommendation.skillsToLearn.map((skill: string, skillIdx: number) => (
                        <motion.span
                          key={skillIdx}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 rounded-full text-sm font-medium"
                          style={{
                            backgroundColor: CHART_COLORS[skillIdx % CHART_COLORS.length],
                            color: COLORS.light,
                          }}
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default TrendsPage;
