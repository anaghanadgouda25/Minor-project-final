import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import type { NextPage } from 'next';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardData {
  trending: any;
  placement: any;
  salary: any;
  timestamp: string;
}

const AnalyticsDashboard: NextPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [filter, setFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/analytics/dashboard');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.success) {
        setDashboardData(result.data as DashboardData);
      } else {
        setError(result.error || 'Failed to load analytics');
      }
    } catch (err: any) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError('Error connecting to server: ' + errorMessage);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/analytics/dashboard?refresh=true');
      const result = await response.json();
      
      if (result.success) {
        setDashboardData(result.data);
        setError(null);
      } else {
        setError(result.error || 'Failed to refresh analytics');
      }
    } catch (err) {
      setError('Error refreshing data: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const exportData = async (format = 'json') => {
    try {
      const response = await fetch(`/api/analytics/export?format=${format}`);
      
      if (format === 'json') {
        const data = await response.json();
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2)));
        element.setAttribute('download', 'analytics-report.json');
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
      } else {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'analytics-report.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (err) {
      setError('Error exporting data: ' + err.message);
    }
  };

  if (loading && !dashboardData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Analytics Dashboard...</p>
        </div>
      </div>
    );
  }

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

  const skillDemand = dashboardData?.trending?.skill_demand?.top_demanded_skills || {};
  const categoryTrends = dashboardData?.trending?.category_trends?.category_distribution || {};
  const placementStats = dashboardData?.placement?.statistics || {};
  const salaryData = dashboardData?.salary?.salary_comparison?.by_role || {};

  // Prepare chart data
  const skillChartData = Object.entries(skillDemand).map(([skill, count]) => ({
    name: skill,
    demand: count
  })).sort((a, b) => b.demand - a.demand).slice(0, 10);

  const categoryChartData = Object.entries(categoryTrends).map(([category, count]) => ({
    name: category,
    value: count
  }));

  const salaryChartData = Object.entries(salaryData).map(([role, data]) => ({
    name: role,
    min: data.min,
    max: data.max,
    average: data.average
  })).slice(0, 8);

  return (
    <>
      <Head>
        <title>Analytics & Insights Dashboard</title>
        <meta name="description" content="Trend Analysis and Prediction Dashboard" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 shadow-lg">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">Analytics & Insights Dashboard</h1>
                <p className="text-blue-100">Comprehensive Trend Analysis, Predictions, and Market Insights</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={refreshData}
                  disabled={loading}
                  className="px-4 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 disabled:opacity-50 transition"
                >
                  {loading ? 'Refreshing...' : 'Refresh'}
                </button>
                <button
                  onClick={() => exportData('json')}
                  className="px-4 py-2 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition"
                >
                  Export JSON
                </button>
                <button
                  onClick={() => exportData('csv')}
                  className="px-4 py-2 bg-white/20 text-white rounded-lg font-semibold hover:bg-white/30 transition"
                >
                  Export CSV
                </button>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4 rounded-lg">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Tabs */}
          <div className="flex gap-2 bg-slate-800 p-2 rounded-lg w-fit">
            {['overview', 'trending', 'placement', 'salary'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard
                  title="Total Internships"
                  value={dashboardData?.trending?.internship_analysis?.total_internships || 0}
                  subtitle="Available Positions"
                  icon="🎯"
                />
                <MetricCard
                  title="Placement Rate"
                  value={`${placementStats.placement_rate || 0}%`}
                  subtitle={`${placementStats.placed || 0}/${placementStats.total_students || 0} Placed`}
                  icon="📈"
                />
                <MetricCard
                  title="Top Skill Demand"
                  value={Object.keys(skillDemand)[0] || 'N/A'}
                  subtitle={`${skillDemand[Object.keys(skillDemand)[0]] || 0} mentions`}
                  icon="⚡"
                />
                <MetricCard
                  title="Trending Category"
                  value={dashboardData?.trending?.category_trends?.trending_category || 'N/A'}
                  subtitle={`${categoryTrends[dashboardData?.trending?.category_trends?.trending_category] || 0} positions`}
                  icon="🚀"
                />
              </div>

              {/* Charts Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Skills Bar Chart */}
                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-4">Top Demanded Skills</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={skillChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis dataKey="name" stroke="#999" angle={-45} textAnchor="end" height={80} />
                      <YAxis stroke="#999" />
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                      <Bar dataKey="demand" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Category Distribution Pie Chart */}
                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-4">Internship Category Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* Trending Tab */}
          {activeTab === 'trending' && (
            <div className="space-y-6">
              <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-white mb-6">Trending Technologies</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  {Object.entries(skillDemand).slice(0, 15).map(([skill, demand]) => (
                    <div key={skill} className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-4 text-white">
                      <p className="font-bold text-lg">{skill}</p>
                      <p className="text-2xl font-bold mt-2">{demand}</p>
                      <p className="text-sm text-blue-100">Mentions</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Category Analysis */}
              <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-white mb-6">Category-wise Distribution</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(categoryTrends).map(([category, count]) => (
                    <div key={category} className="bg-slate-700 rounded-lg p-4 border-l-4 border-blue-500">
                      <p className="text-slate-300 text-sm mb-2">{category}</p>
                      <p className="text-3xl font-bold text-white">{count}</p>
                      <p className="text-xs text-slate-400 mt-2">Postings</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Placement Tab */}
          {activeTab === 'placement' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <MetricCard
                  title="Total Students"
                  value={placementStats.total_students || 0}
                  subtitle="Students Analyzed"
                  icon="👥"
                />
                <MetricCard
                  title="Students Placed"
                  value={placementStats.placed || 0}
                  subtitle={`${placementStats.placement_rate || 0}% Success Rate`}
                  icon="✅"
                />
                <MetricCard
                  title="Not Placed"
                  value={placementStats.not_placed || 0}
                  subtitle="Need improvement"
                  icon="📋"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-4">Average CGPA Analysis</h3>
                  <div className="space-y-4">
                    <div className="bg-slate-700 rounded-lg p-4">
                      <p className="text-slate-300 mb-2">Avg CGPA - Placed Students</p>
                      <p className="text-3xl font-bold text-green-400">{placementStats.avg_cgpa_placed || 0}</p>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-4">
                      <p className="text-slate-300 mb-2">Avg CGPA - Not Placed Students</p>
                      <p className="text-3xl font-bold text-red-400">{placementStats.avg_cgpa_not_placed || 0}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                  <h3 className="text-xl font-bold text-white mb-4">Placement Insights</h3>
                  <ul className="space-y-3 text-slate-300">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">→</span>
                      <span>Students with CGPA above {placementStats.avg_cgpa_placed || 0} have higher placement chances</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">→</span>
                      <span>Internship experience is a key factor in placement success</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400 font-bold">→</span>
                      <span>Certifications significantly improve placement prospects</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Salary Tab */}
          {activeTab === 'salary' && (
            <div className="space-y-6">
              <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-white mb-6">Salary Trends by Role</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={salaryChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="name" stroke="#999" angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="#999" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                    <Legend />
                    <Bar dataKey="min" fill="#8b5cf6" name="Min Salary" />
                    <Bar dataKey="average" fill="#3b82f6" name="Average Salary" />
                    <Bar dataKey="max" fill="#10b981" name="Max Salary" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {salaryChartData.slice(0, 6).map((role) => (
                  <div key={role.name} className="bg-slate-800 rounded-lg p-4">
                    <h4 className="font-bold text-white mb-3">{role.name}</h4>
                    <div className="space-y-2 text-slate-300">
                      <p>Min: <span className="font-bold text-blue-400">${role.min.toLocaleString()}</span></p>
                      <p>Avg: <span className="font-bold text-green-400">${role.average.toLocaleString()}</span></p>
                      <p>Max: <span className="font-bold text-yellow-400">${role.max.toLocaleString()}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/**
 * Metric Card Component
 */
interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: string;
}

function MetricCard({ title, value, subtitle, icon }: MetricCardProps) {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-6 shadow-lg border border-slate-600 hover:border-blue-500 transition transform hover:scale-105 duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-slate-400 text-sm font-semibold uppercase tracking-wide">{title}</p>
          <p className="text-4xl font-bold text-white mt-2">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
      <p className="text-slate-400 text-xs">{subtitle}</p>
    </div>
  );
}

export default AnalyticsDashboard;
