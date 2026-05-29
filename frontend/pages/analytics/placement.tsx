/**
 * Placement Prediction Page
 * Allows students to predict their placement chances
 */

import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export default function PlacementPredictionPage() {
  const [loading, setLoading] = useState(true);
  const [placementData, setPlacementData] = useState(null);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');

  // Prediction form state
  const [formData, setFormData] = useState({
    CGPA: 7.5,
    Internships: 1,
    Projects: 2,
    'Workshops/Certifications': 1,
    AptitudeTestScore: 75,
    SoftSkillsRating: 4.0,
    ExtracurricularActivities: 'Yes',
    PlacementTraining: 'Yes',
    SSC_Marks: 70,
    HSC_Marks: 75
  });

  const [prediction, setPrediction] = useState(null);
  const [predictLoading, setPredictLoading] = useState(false);

  useEffect(() => {
    fetchPlacementData();
  }, []);

  const fetchPlacementData = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/analytics/placement');
      const result = await response.json();
      
      if (result.success) {
        setPlacementData(result.data);
        setError(null);
      } else {
        setError(result.error || 'Failed to load placement data');
      }
    } catch (err) {
      setError('Error connecting to server: ' + err.message);
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: isNaN(value) ? value : parseFloat(value)
    });
  };

  const handlePredict = async () => {
    try {
      setPredictLoading(true);
      const response = await fetch('http://localhost:5000/api/analytics/predict-placement', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      
      if (result.success) {
        setPrediction(result.data);
      } else {
        setError('Prediction failed: ' + result.error);
      }
    } catch (err) {
      setError('Error making prediction: ' + err.message);
    } finally {
      setPredictLoading(false);
    }
  };

  if (loading && !placementData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Placement Data...</p>
        </div>
      </div>
    );
  }

  const stats = placementData?.statistics || {};
  const importance = placementData?.feature_importance?.feature_importance || {};

  const placementChartData = [
    { name: 'Placed', value: stats.placed || 0, color: '#10b981' },
    { name: 'Not Placed', value: stats.not_placed || 0, color: '#ef4444' }
  ];

  const importanceData = Object.entries(importance)
    .map(([feature, score]) => ({
      feature: feature.replace(/_/g, ' '),
      importance: (score * 100).toFixed(2)
    }))
    .slice(0, 8);

  const predictionColor = prediction?.prediction === 'Placed' ? '#10b981' : '#ef4444';
  const confidencePercentage = (prediction?.confidence * 100).toFixed(1);

  return (
    <>
      <Head>
        <title>Placement Prediction - Analytics Dashboard</title>
        <meta name="description" content="Predict your placement chances with our ML model" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6 shadow-lg">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">🎓 Placement Prediction & Analysis</h1>
            <p className="text-purple-100">ML-Powered placement prediction based on student profiles</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 m-4 rounded-lg">
            <p className="text-red-700 font-semibold">Error: {error}</p>
          </div>
        )}

        <div className="max-w-7xl mx-auto p-6 space-y-6">
          {/* Navigation Tabs */}
          <div className="flex gap-2 bg-slate-800 p-2 rounded-lg w-fit">
            {['overview', 'prediction', 'insights'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSection(tab)}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  activeSection === tab
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Overview Section */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              {/* Key Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard
                  title="Total Students"
                  value={stats.total_students || 0}
                  subtitle="Analyzed"
                  icon="👥"
                  color="from-blue-600 to-blue-400"
                />
                <StatCard
                  title="Placement Rate"
                  value={`${stats.placement_rate || 0}%`}
                  subtitle="Success Rate"
                  icon="📈"
                  color="from-green-600 to-green-400"
                />
                <StatCard
                  title="Students Placed"
                  value={stats.placed || 0}
                  subtitle={`Avg CGPA: ${stats.avg_cgpa_placed || 0}`}
                  icon="✅"
                  color="from-purple-600 to-purple-400"
                />
                <StatCard
                  title="Not Placed"
                  value={stats.not_placed || 0}
                  subtitle={`Avg CGPA: ${stats.avg_cgpa_not_placed || 0}`}
                  icon="📋"
                  color="from-orange-600 to-orange-400"
                />
              </div>

              {/* Placement Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-white mb-6">Placement Distribution</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={placementChartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value, percent }) =>
                          `${name}: ${value} (${(percent * 100).toFixed(0)}%)`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {placementChartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-white mb-6">CGPA Comparison</h3>
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-green-600/20 to-green-400/20 rounded-lg p-4 border border-green-500">
                      <p className="text-slate-300 text-sm mb-2">Average CGPA - Placed Students</p>
                      <p className="text-4xl font-bold text-green-400">{stats.avg_cgpa_placed || 0}</p>
                      <div className="mt-3 bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{
                            width: `${((stats.avg_cgpa_placed || 0) / 10) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-red-600/20 to-red-400/20 rounded-lg p-4 border border-red-500">
                      <p className="text-slate-300 text-sm mb-2">Average CGPA - Not Placed Students</p>
                      <p className="text-4xl font-bold text-red-400">{stats.avg_cgpa_not_placed || 0}</p>
                      <div className="mt-3 bg-slate-700 rounded-full h-2">
                        <div
                          className="bg-red-500 h-2 rounded-full"
                          style={{
                            width: `${((stats.avg_cgpa_not_placed || 0) / 10) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>

                    <div className="bg-slate-700 rounded-lg p-4 border-l-4 border-blue-500">
                      <p className="text-slate-300 text-sm mb-2">CGPA Difference</p>
                      <p className="text-2xl font-bold text-blue-400">
                        {((stats.avg_cgpa_placed || 0) - (stats.avg_cgpa_not_placed || 0)).toFixed(2)}
                      </p>
                      <p className="text-xs text-slate-400 mt-2">Higher CGPA improves placement chances</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Prediction Section */}
          {activeSection === 'prediction' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Prediction Form */}
                <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-white mb-6">🔮 Student Profile</h3>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormInput
                        label="CGPA"
                        name="CGPA"
                        type="number"
                        value={formData.CGPA}
                        onChange={handleFormChange}
                        min="0"
                        max="10"
                        step="0.1"
                      />
                      <FormInput
                        label="Internships"
                        name="Internships"
                        type="number"
                        value={formData.Internships}
                        onChange={handleFormChange}
                        min="0"
                        max="5"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormInput
                        label="Projects"
                        name="Projects"
                        type="number"
                        value={formData.Projects}
                        onChange={handleFormChange}
                        min="0"
                        max="10"
                      />
                      <FormInput
                        label="Certifications"
                        name="Workshops/Certifications"
                        type="number"
                        value={formData['Workshops/Certifications']}
                        onChange={handleFormChange}
                        min="0"
                        max="5"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormInput
                        label="Aptitude Score"
                        name="AptitudeTestScore"
                        type="number"
                        value={formData.AptitudeTestScore}
                        onChange={handleFormChange}
                        min="0"
                        max="100"
                      />
                      <FormInput
                        label="Soft Skills (1-5)"
                        name="SoftSkillsRating"
                        type="number"
                        value={formData.SoftSkillsRating}
                        onChange={handleFormChange}
                        min="1"
                        max="5"
                        step="0.1"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormSelect
                        label="Extracurricular"
                        name="ExtracurricularActivities"
                        value={formData.ExtracurricularActivities}
                        onChange={handleFormChange}
                        options={['Yes', 'No']}
                      />
                      <FormSelect
                        label="Placement Training"
                        name="PlacementTraining"
                        value={formData.PlacementTraining}
                        onChange={handleFormChange}
                        options={['Yes', 'No']}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <FormInput
                        label="SSC Marks"
                        name="SSC_Marks"
                        type="number"
                        value={formData.SSC_Marks}
                        onChange={handleFormChange}
                        min="0"
                        max="100"
                      />
                      <FormInput
                        label="HSC Marks"
                        name="HSC_Marks"
                        type="number"
                        value={formData.HSC_Marks}
                        onChange={handleFormChange}
                        min="0"
                        max="100"
                      />
                    </div>

                    <button
                      onClick={handlePredict}
                      disabled={predictLoading}
                      className="w-full mt-6 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-bold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 transition"
                    >
                      {predictLoading ? 'Analyzing...' : '🔮 Predict Placement'}
                    </button>
                  </div>
                </div>

                {/* Prediction Result */}
                {prediction && (
                  <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                    <h3 className="text-2xl font-bold text-white mb-6">Prediction Result</h3>

                    <div className={`bg-gradient-to-br from-${prediction.prediction === 'Placed' ? 'green' : 'red'}-600/20 to-${prediction.prediction === 'Placed' ? 'green' : 'red'}-400/20 rounded-lg p-6 border-2 border-${prediction.prediction === 'Placed' ? 'green' : 'red'}-500 mb-6`}
                      style={{
                        background: `linear-gradient(135deg, ${predictionColor}20, ${predictionColor}10)`,
                        borderColor: predictionColor
                      }}
                    >
                      <p className="text-slate-300 text-sm mb-2">Predicted Status</p>
                      <p className="text-5xl font-bold mb-2" style={{ color: predictionColor }}>
                        {prediction.prediction}
                      </p>
                      <p className="text-lg font-semibold text-slate-200">
                        Confidence: <span style={{ color: predictionColor }}>{confidencePercentage}%</span>
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-lg font-bold text-white">Success Factors</h4>
                      {prediction.factors && Object.entries(prediction.factors).map(([factor, assessment]) => (
                        <div key={factor} className="bg-slate-700 rounded-lg p-3">
                          <p className="text-slate-300 text-sm font-semibold uppercase tracking-wide mb-1">
                            {factor.replace('_', ' ')}
                          </p>
                          <p className="text-slate-200">{assessment}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 bg-slate-700/50 rounded-lg p-4 border-l-4 border-blue-500">
                      <p className="text-slate-300 text-sm mb-2">💡 Recommendation</p>
                      <p className="text-slate-200">
                        {prediction.confidence > 0.7 
                          ? 'Excellent chance of placement! Focus on preparing for interviews.' 
                          : 'Keep improving your skills. Focus on areas with lower scores.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Insights Section */}
          {activeSection === 'insights' && (
            <div className="space-y-6">
              {/* Feature Importance */}
              <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
                <h3 className="text-2xl font-bold text-white mb-6">Key Factors Influencing Placement</h3>
                
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={importanceData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis type="number" stroke="#999" />
                    <YAxis dataKey="feature" type="category" stroke="#999" width={150} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
                    <Bar dataKey="importance" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Insights Cards */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">📊 Key Insights</h3>
                
                <InsightCard
                  icon="📚"
                  title="CGPA Matters Most"
                  description="Average CGPA is the strongest predictor of placement. Maintaining above 7.0 increases placement chances significantly."
                />
                
                <InsightCard
                  icon="💼"
                  title="Practical Experience Counts"
                  description="Internships and projects demonstrate practical skills. Students with 2+ internships have higher placement rates."
                />
                
                <InsightCard
                  icon="🎓"
                  title="Certifications Help"
                  description="Relevant certifications (AWS, Azure, etc.) boost placement chances by showcasing commitment to continuous learning."
                />
                
                <InsightCard
                  icon="🗣️"
                  title="Soft Skills Are Essential"
                  description="Communication skills and extracurricular involvement significantly improve placement prospects."
                />
                
                <InsightCard
                  icon="📋"
                  title="Placement Training Works"
                  description="Formal placement training preparation improves aptitude scores and interview performance."
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/**
 * Helper Components
 */
function StatCard({ title, value, subtitle, icon, color }) {
  return (
    <div className={`bg-gradient-to-br ${color} rounded-lg p-6 text-white shadow-lg hover:shadow-xl transition transform hover:scale-105`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-semibold text-white/80 uppercase tracking-wide">{title}</p>
          <p className="text-4xl font-bold mt-2">{value}</p>
        </div>
        <span className="text-4xl">{icon}</span>
      </div>
      <p className="text-sm text-white/70 mt-2">{subtitle}</p>
    </div>
  );
}

function FormInput({ label, name, type, value, onChange, min, max, step }) {
  return (
    <div>
      <label className="block text-slate-300 text-sm font-semibold mb-2">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none"
      />
    </div>
  );
}

function FormSelect({ label, name, value, onChange, options }) {
  return (
    <div>
      <label className="block text-slate-300 text-sm font-semibold mb-2">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 bg-slate-700 text-white rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none"
      >
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

function InsightCard({ icon, title, description }) {
  return (
    <div className="bg-slate-800 rounded-lg p-4 border-l-4 border-purple-500 hover:border-purple-400 transition">
      <div className="flex items-start gap-4">
        <span className="text-3xl">{icon}</span>
        <div className="flex-1">
          <p className="text-lg font-bold text-white mb-1">{title}</p>
          <p className="text-slate-300">{description}</p>
        </div>
      </div>
    </div>
  );
}
