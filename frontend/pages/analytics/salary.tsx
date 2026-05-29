/**
 * Salary Analysis & Trends Page
 * Shows compensation data, salary trends, and role comparisons
 */

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';

export default function SalaryAnalysisPage() {
  const [loading, setLoading] = useState(true);
  const [salaryData, setSalaryData] = useState(null);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('role');

  useEffect(() => {
    fetchSalaryData();
  }, []);

  const fetchSalaryData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/analytics/salary');
      const result = await response.json();
      
      if (result.success) {
        setSalaryData(result.data);
        setError(null);
      } else {
        setError(result.error || 'Failed to load salary data');
      }
    } catch (err) {
      setError('Error connecting to server: ' + err.message);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Salary Data...</p>
        </div>
      </div>
    );
  }

  const byRole = salaryData?.salary_by_role || {};
  const byLocation = salaryData?.salary_by_location || {};
  const byExperience = salaryData?.salary_comparison?.by_experience || {};

  // Prepare chart data
  const roleChartData = Object.entries(byRole)
    .map(([role, data]) => ({
      role: role,
      min: data.min,
      average: data.average,
      max: data.max
    }))
    .sort((a, b) => b.average - a.average);

  const locationChartData = Object.entries(byLocation)
    .map(([location, data]) => ({
      location: location.split(',')[0], // Just city name
      salary: data.average_salary || 0
    }))
    .sort((a, b) => b.salary - a.salary);

  const experienceData = Object.entries(byExperience)
    .map(([level, data]) => ({
      level,
      min: data.min_salary,
      average: data.average,
      max: data.max_salary
    }));

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f87171'];

  return (
    <>
      <Head>
        <title>Salary Analysis & Compensation Trends</title>
        <meta name="description" content="Comprehensive salary analysis by role, location, and experience" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-6 shadow-lg">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">💰 Salary Analysis & Compensation Trends</h1>
            <p className="text-green-100">Market salary data by role, location, and experience level</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4 rounded-lg">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* View Mode Selector */}
          <div className="flex gap-2 bg-slate-800 p-2 rounded-lg w-fit">
            {[
              { id: 'role', label: 'By Role' },
              { id: 'location', label: 'By Location' },
              { id: 'experience', label: 'By Experience' }
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  viewMode === mode.id
                    ? 'bg-green-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* By Role View */}
          {viewMode === 'role' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">Salary by Role</h2>

              {/* Salary Range Chart */}
              <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={roleChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="role" stroke="#999" angle={-45} textAnchor="end" height={100} />
                    <YAxis stroke="#999" label={{ value: 'Salary ($)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                      formatter={(value) => `$${value.toLocaleString()}`}
                    />
                    <Legend />
                    <Bar dataKey="min" fill="#8b5cf6" name="Min Salary" />
                    <Bar dataKey="average" fill="#3b82f6" name="Average Salary" />
                    <Bar dataKey="max" fill="#10b981" name="Max Salary" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Role Details */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Detailed Role Analysis</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {roleChartData.map((role) => (
                    <div
                      key={role.role}
                      className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg p-4 border border-slate-600 hover:border-green-500 transition"
                    >
                      <h4 className="text-lg font-bold text-white mb-4">{role.role}</h4>
                      
                      <div className="space-y-3">
                        <div>
                          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Min Salary</p>
                          <p className="text-xl font-bold text-purple-400">${role.min.toLocaleString()}</p>
                        </div>
                        
                        <div>
                          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Average Salary</p>
                          <p className="text-2xl font-bold text-blue-400">${role.average.toLocaleString()}</p>
                        </div>
                        
                        <div>
                          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Max Salary</p>
                          <p className="text-xl font-bold text-green-400">${role.max.toLocaleString()}</p>
                        </div>

                        <div className="pt-2 border-t border-slate-600">
                          <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Range</p>
                          <p className="text-sm text-slate-300">${(role.max - role.min).toLocaleString()}</p>
                        </div>
                      </div>

                      {/* Salary Range Visualization */}
                      <div className="mt-4 bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-purple-500 via-blue-500 to-green-500 h-2 rounded-full"
                          style={{
                            width: '100%'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Paying Roles */}
              <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 border-l-4 border-green-500 rounded-lg p-6">
                <h3 className="text-2xl font-bold text-white mb-4">🏆 Top Paying Roles</h3>
                
                <div className="space-y-3">
                  {roleChartData.slice(0, 5).map((role, idx) => (
                    <div key={role.role} className="flex items-center justify-between bg-slate-800/50 rounded-lg p-3">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-green-400">#{idx + 1}</span>
                        <span className="text-white font-semibold">{role.role}</span>
                      </div>
                      <span className="text-lg font-bold text-green-400">${role.average.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* By Location View */}
          {viewMode === 'location' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">Salary by Location</h2>

              <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={locationChartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis type="number" stroke="#999" label={{ value: 'Average Salary ($)', position: 'insideBottomRight', offset: -5 }} />
                    <YAxis dataKey="location" type="category" stroke="#999" width={150} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                      formatter={(value) => `$${value.toLocaleString()}`}
                    />
                    <Bar dataKey="salary" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {locationChartData.slice(0, 12).map((loc, idx) => (
                  <div
                    key={loc.location}
                    className="bg-slate-800 rounded-lg p-4 border-l-4 border-green-500 hover:border-green-400 transition"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-slate-400 text-sm mb-1">📍 {loc.location}</p>
                        <p className="text-3xl font-bold text-green-400">${loc.salary.toLocaleString()}</p>
                      </div>
                      <span className="text-2xl">#{idx + 1}</span>
                    </div>
                    <div className="bg-slate-700 rounded-full h-2 mt-3">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${(loc.salary / Math.max(...locationChartData.map(l => l.salary))) * 100}%`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* By Experience View */}
          {viewMode === 'experience' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">Salary Progression by Experience</h2>

              <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={experienceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="level" stroke="#999" />
                    <YAxis stroke="#999" label={{ value: 'Salary ($)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                      formatter={(value) => `$${value.toLocaleString()}`}
                    />
                    <Legend />
                    <Bar dataKey="min" fill="#8b5cf6" name="Min Salary" />
                    <Bar dataKey="average" fill="#3b82f6" name="Average Salary" />
                    <Bar dataKey="max" fill="#10b981" name="Max Salary" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {experienceData.map((exp, idx) => (
                  <div
                    key={exp.level}
                    className={`bg-gradient-to-br ${
                      idx === 0 ? 'from-blue-600 to-blue-400' :
                      idx === 1 ? 'from-purple-600 to-purple-400' :
                      idx === 2 ? 'from-orange-600 to-orange-400' :
                      'from-green-600 to-green-400'
                    } rounded-lg p-6 text-white shadow-lg`}
                  >
                    <h4 className="text-xl font-bold mb-4">{exp.level}</h4>
                    
                    <div className="space-y-2 text-sm">
                      <p>Min: <span className="font-bold float-right">${exp.min.toLocaleString()}</span></p>
                      <p>Avg: <span className="font-bold float-right">${exp.average.toLocaleString()}</span></p>
                      <p>Max: <span className="font-bold float-right">${exp.max.toLocaleString()}</span></p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/20">
                      <p className="text-xs opacity-75">Salary Growth</p>
                      <p className="text-2xl font-bold mt-1">
                        {idx < experienceData.length - 1
                          ? `+${(((experienceData[idx + 1]?.average || 0) - exp.average) / exp.average * 100).toFixed(0)}%`
                          : 'Peak'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Career Path Insight */}
              <div className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border-l-4 border-yellow-500 rounded-lg p-6">
                <h3 className="text-2xl font-bold text-white mb-4">📈 Career Progression</h3>
                
                <div className="space-y-2 text-slate-200">
                  <p>• <strong className="text-white">Entry Level</strong> professionals start with average salary of ${experienceData[0]?.average.toLocaleString() || '0'}</p>
                  <p>• <strong className="text-white">Mid Level</strong> professionals see an increase to ${experienceData[1]?.average.toLocaleString() || '0'} (avg growth: {experienceData[1] && experienceData[0] ? `${(((experienceData[1].average - experienceData[0].average) / experienceData[0].average) * 100).toFixed(0)}%` : '0'})</p>
                  <p>• <strong className="text-white">Senior Level</strong> reach approximately ${experienceData[2]?.average.toLocaleString() || '0'}</p>
                  <p>• <strong className="text-white">Expert Level</strong> professionals earn up to ${experienceData[3]?.average.toLocaleString() || '0'}</p>
                </div>
              </div>
            </div>
          )}

          {/* General Insights */}
          <div className="bg-slate-800 rounded-lg p-6 shadow-lg border border-slate-600">
            <h3 className="text-2xl font-bold text-white mb-4">💡 Salary Insights</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-slate-300">
              <div>
                <p className="font-semibold text-white mb-2">💻 Highest Paying Roles</p>
                <p className="text-sm">Cloud Architects and Senior Engineers command the highest salaries, averaging over $120,000 annually.</p>
              </div>
              
              <div>
                <p className="font-semibold text-white mb-2">📍 Location Impact</p>
                <p className="text-sm">Salaries vary significantly by location, with tech hubs offering 30-40% higher compensation than other areas.</p>
              </div>
              
              <div>
                <p className="font-semibold text-white mb-2">📊 Experience Matters</p>
                <p className="text-sm">Average salary growth: 40-50% from entry to mid-level, and 30-40% from mid to senior level positions.</p>
              </div>
              
              <div>
                <p className="font-semibold text-white mb-2">🎯 Market Trends</p>
                <p className="text-sm">AI/ML and Cloud technologies command premium salaries, with 20-30% higher compensation than traditional roles.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
