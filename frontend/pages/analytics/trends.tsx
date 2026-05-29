import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import type { NextPage } from 'next';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface TrendingData {
  skill_demand: Record<string, number>;
  category_trends: any;
  internship_analysis: any;
  job_analysis: any;
}

const TrendsPage: NextPage = () => {
  const [loading, setLoading] = useState(true);
  const [trendingData, setTrendingData] = useState(null);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState('demand');

  useEffect(() => {
    fetchTrendingData();
  }, []);

  const fetchTrendingData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/analytics/trending');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setTrendingData(result.data as TrendingData);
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
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Trends...</p>
        </div>
      </div>
    );
  }

  const skillDemand = trendingData?.skill_demand?.top_demanded_skills || {};
  const categoryDistribution = trendingData?.category_trends?.category_distribution || {};
  const locations = trendingData?.internship_analysis?.top_locations || {};
  const jobCategories = trendingData?.job_analysis?.top_categories || {};

  // Prepare chart data
  const skillTrendData = Object.entries(skillDemand)
    .map(([skill, demand]) => ({ skill, demand }))
    .sort((a, b) => {
      if (sortBy === 'demand') return b.demand - a.demand;
      return a.skill.localeCompare(b.skill);
    });

  const locationData = Object.entries(locations)
    .map(([location, count]) => ({ location, postings: count }))
    .sort((a, b) => b.postings - a.postings)
    .slice(0, 10);

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f87171', '#fbbf24'];

  return (
    <>
      <Head>
        <title>Trending Technologies & Skills</title>
        <meta name="description" content="Detailed analysis of trending technologies and market demands" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-teal-600 text-white p-6 shadow-lg">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">🚀 Trending Technologies & Skills Analysis</h1>
            <p className="text-green-100">Market demand analysis based on internship and job postings</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4 rounded-lg">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Top Skills Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold text-white">Top 20 In-Demand Skills</h2>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600"
              >
                <option value="demand">Sort by Demand</option>
                <option value="name">Sort A-Z</option>
              </select>
            </div>

            {/* Skills Bar Chart */}
            <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={skillTrendData.slice(0, 15)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="skill" stroke="#999" angle={-45} textAnchor="end" height={100} />
                  <YAxis stroke="#999" />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                  <Bar dataKey="demand" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {skillTrendData.slice(0, 20).map((item, idx) => (
                <div
                  key={item.skill}
                  className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-4 text-white shadow-lg hover:shadow-xl transition transform hover:scale-105"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-2xl font-bold text-blue-200">#{idx + 1}</span>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full">Popular</span>
                  </div>
                  <p className="font-bold text-lg">{item.skill}</p>
                  <p className="text-2xl font-bold mt-3">{item.demand}</p>
                  <p className="text-sm text-blue-100 mt-1">Mentions</p>
                </div>
              ))}
            </div>
          </div>

          {/* Location Analysis */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white">Top Job Locations</h2>

            <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={locationData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis type="number" stroke="#999" />
                  <YAxis dataKey="location" type="category" stroke="#999" width={150} />
                  <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                  <Bar dataKey="postings" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {locationData.map((loc, idx) => (
                <div
                  key={loc.location}
                  className="bg-slate-800 rounded-lg p-4 border-l-4 border-green-500 hover:border-green-400 transition"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-slate-400 text-sm mb-1">📍 {loc.location}</p>
                      <p className="text-3xl font-bold text-white">{loc.postings}</p>
                    </div>
                    <span className="text-2xl">🏢</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Distribution */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white">Internship Categories</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(categoryDistribution).map(([category, count], idx) => (
                <div
                  key={category}
                  className="bg-gradient-to-br rounded-lg p-6 text-white shadow-lg hover:shadow-xl transition transform hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${COLORS[idx % COLORS.length]}, ${COLORS[(idx + 1) % COLORS.length]})`
                  }}
                >
                  <p className="text-sm font-semibold text-white/80 uppercase tracking-wide mb-2">Category</p>
                  <p className="text-2xl font-bold mb-3">{category}</p>
                  <p className="text-4xl font-bold mb-2">{count}</p>
                  <p className="text-sm text-white/70">Postings Available</p>
                </div>
              ))}
            </div>
          </div>

          {/* Job Categories Comparison */}
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-white">Job Categories by Demand</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(jobCategories)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 9)
                .map(([category, count], idx) => (
                  <div
                    key={category}
                    className="bg-slate-800 rounded-lg p-4 border-l-4 border-blue-500"
                  >
                    <p className="text-slate-300 text-sm mb-2 font-semibold">{category}</p>
                    <div className="flex items-end gap-3">
                      <p className="text-4xl font-bold text-blue-400">{count}</p>
                      <p className="text-slate-400 text-sm mb-1">Jobs</p>
                    </div>
                    <div className="mt-3 bg-slate-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition"
                        style={{
                          width: `${(count / Math.max(...Object.values(jobCategories))) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Key Insights */}
          <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-l-4 border-yellow-500 rounded-lg p-6">
            <h3 className="text-2xl font-bold text-white mb-4">💡 Key Insights</h3>
            <ul className="space-y-3 text-slate-200">
              <li className="flex items-start gap-3">
                <span className="text-yellow-400 font-bold text-xl">→</span>
                <span>
                  <strong className="text-white">{Object.keys(skillDemand)[0]}</strong> is the most in-demand skill with <strong className="text-yellow-400">{Object.values(skillDemand)[0]}</strong> mentions
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-yellow-400 font-bold text-xl">→</span>
                <span>
                  <strong className="text-white">AI/ML technologies</strong> show rapid growth with combined demand for Python, TensorFlow, and PyTorch
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-yellow-400 font-bold text-xl">→</span>
                <span>
                  <strong className="text-white">Full-stack development</strong> remains highly sought after, combining frontend and backend skills
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-yellow-400 font-bold text-xl">→</span>
                <span>
                  <strong className="text-white">Cloud technologies</strong> (AWS, Azure, GCP) are essential for modern application development
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default TrendsPage;
