import React, { useState, useEffect } from 'react';
import Head from 'next/head';

interface Internship {
  id: string;
  title: string;
  company: string;
  matchScore: number;
  location: string;
  category: string;
}

interface SkillGap {
  skill: string;
  importance: 'high' | 'medium' | 'low';
  recommendation: string;
}

interface TrendingSkill {
  skill: string;
  demandScore: number;
  trendPercentage: number;
}

interface RecommendationResponse {
  placementReadiness: {
    score: number;
    metrics: {
      technicalSkills: number;
      experienceLevel: number;
      projectPortfolio: number;
      softSkills: number;
    };
  };
  internships: Internship[];
  skillGaps: SkillGap[];
  trendingSkills: TrendingSkill[];
}

const TargetDomains = [
  'Software Engineering',
  'Frontend Developer',
  'Backend Developer',
  'Data Science',
  'Machine Learning',
  'Cloud Architect',
  'UI/UX Design',
];

export default function RecommendationPage() {
  const [skills, setSkills] = useState('');
  const [targetDomain, setTargetDomain] = useState('Software Engineering');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<RecommendationResponse | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleGenerateRecommendations = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const skillsArray = skills
        .split(',')
        .map((s) => s.trim())
        .filter((s) => s);

      if (skillsArray.length === 0) {
        setError('Please enter at least one skill');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/recommendation/dashboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          student_id: 1,
          skills: skillsArray,
          target_domain: targetDomain,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate recommendations');
      }
      
      
      const result = await response.json();
      console.log("RAW API RESPONSE:");
      console.log(JSON.stringify(result, null, 2));
      console.log("PLACEMENT READINESS:", result.placement_readiness);
      
      const formattedData = {
        internships: (result.internship_recommendations || []).map(item => ({
            title: item.title,
            company: item.company_name,
            location: item.location,
            category: item.category,
            matchScore: Math.round(item.match_score * 100),
            url: item.url
        })),

        placementReadiness: {
            score: result.placement_readiness?.overall_score || 0,

            metrics: {
            technicalSkills:
                result.placement_readiness?.skill_alignment || 0,

            experienceLevel:
                result.placement_readiness?.experience_factor || 0,

            projectPortfolio:
                result.placement_readiness?.cgpa_factor || 0,

            softSkills:
                result.placement_readiness?.skill_alignment || 0
            }
        },

        skillGaps: (result.skill_gap_analysis || []).map(gap => ({
            skill: gap.skill,
            importance:
            gap.gap > 0.8
                ? "high"
                : gap.gap > 0.5
                ? "medium"
                : "low"
        })),

        trendingSkills: (result.trending_skills_chart || []).map(skill => ({
            name: skill.role_title,
            demandScore: skill.trending_velocity_score,
            trend: `+${skill.trending_velocity_score}%`
        }))
        };

        setData(formattedData);
      
      setData(formattedData);
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'An error occurred. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Career Recommendation Engine - AI Career Intelligence</title>
        <meta
          name="description"
          content="Analyze skills, identify gaps, discover internships, and measure placement readiness."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-gradient-to-br from-[#030712] via-[#0a0e1a] to-[#030712] overflow-hidden">
        {/* Background Glows */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" />
          <div className="absolute bottom-32 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse" />
          <div className="absolute top-1/3 right-10 w-80 h-80 bg-indigo-500 rounded-full mix-blend-screen filter blur-3xl opacity-5" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          {/* Hero Section */}
          <section className="px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-12">
            <div className="max-w-7xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center justify-center px-4 py-2 mb-6 sm:mb-8">
                <div className="px-3 py-1 text-xs sm:text-sm font-medium text-blue-300 bg-blue-950/40 border border-blue-500/20 rounded-full backdrop-blur-xl">
                  AI Career Intelligence
                </div>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
                Career Recommendation
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400">
                  Engine
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Analyze skills, identify gaps, discover internships, and measure placement readiness.
              </p>
            </div>
          </section>

          {/* Input Panel */}
          <section className="px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
            <div className="max-w-3xl mx-auto">
              <div className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
                <form onSubmit={handleGenerateRecommendations} className="space-y-6">
                  {/* Skills Input */}
                  <div>
                    <label className="block text-sm font-semibold text-white mb-3">
                      Your Skills
                    </label>
                    <input
                      type="text"
                      placeholder="React, Node.js, Python, AWS (separate with commas)"
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      className="w-full px-4 py-3 sm:py-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                    />
                    <p className="mt-2 text-xs text-gray-500">
                      List the skills you currently possess
                    </p>
                  </div>

                  {/* Target Domain Dropdown */}
                  <div>
                    <label className="block text-sm font-semibold text-white mb-3">
                      Target Domain
                    </label>
                    <select
                      value={targetDomain}
                      onChange={(e) => setTargetDomain(e.target.value)}
                      className="w-full px-4 py-3 sm:py-4 bg-white/[0.05] border border-white/10 rounded-2xl text-white focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 appearance-none cursor-pointer"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b7280' d='M10.293 3.293L6 7.586 1.707 3.293A1 1 0 00.293 4.707l5 5a1 1 0 001.414 0l5-5a1 1 0 10-1.414-1.414z'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 1rem center',
                        paddingRight: '2.5rem',
                      }}
                    >
                      {TargetDomains.map((domain) => (
                        <option key={domain} value={domain} className="bg-gray-900">
                          {domain}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Error Message */}
                  {error && (
                    <div className="px-4 py-3 bg-red-950/40 border border-red-500/20 rounded-2xl">
                      <p className="text-sm text-red-300">{error}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-blue-500/25"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center space-x-2">
                        <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Generating Recommendations</span>
                      </span>
                    ) : (
                      'Generate Recommendations'
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Results Section */}
          {submitted && data && (
            <section className="px-4 sm:px-6 lg:px-8 pb-12 lg:pb-20">
              <div className="max-w-7xl mx-auto space-y-8 lg:space-y-12">
                {/* Placement Readiness */}
                <div className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl">
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                    Placement Readiness
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    {/* Score */}
                    <div className="flex flex-col items-center justify-center">
                      <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                          <circle
                            cx="60"
                            cy="60"
                            r="54"
                            fill="none"
                            stroke="rgb(30, 41, 59)"
                            strokeWidth="8"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="54"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="8"
                            strokeDasharray={`${((data?.placementReadiness?.score ?? 0) / 100) * 339.3} 339.3`}
                            strokeLinecap="round"
                            className="transition-all duration-1000"
                          />
                          <defs>
                            <linearGradient
                              id="gradient"
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="100%"
                            >
                              <stop offset="0%" stopColor="rgb(96, 165, 250)" />
                              <stop offset="100%" stopColor="rgb(168, 85, 247)" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <p className="text-4xl sm:text-5xl font-bold text-white">
                              {data?.placementReadiness?.score || 0}
                            </p>
                            <p className="text-xs sm:text-sm text-gray-400">out of 100</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Metrics */}
                    <div className="flex flex-col justify-center space-y-4">
                      {[
                        { label: 'Technical Skills', value: data?.placementReadiness?.metrics?.technicalSkills ?? 0 },
                        { label: 'Experience Level', value: data?.placementReadiness?.metrics?.experienceLevel ?? 0 },
                        { label: 'Project Portfolio', value: data?.placementReadiness?.metrics?.projectPortfolio ?? 0 },
                        { label: 'Soft Skills', value: data?.placementReadiness?.metrics?.softSkills ?? 0 },
                      ].map((metric, idx) => (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-300">
                              {metric.label}
                            </span>
                            <span className="text-sm font-semibold text-blue-400">
                              {metric.value ?? 0}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-white/[0.05] rounded-full overflow-hidden border border-white/5">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000"
                              style={{ width: `${metric.value ?? 0}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Internship Recommendations */}
                {data?.internships && data.internships.length > 0 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                      Internship Recommendations
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      {(data?.internships ?? []).map((internship) => (
                        <div
                          key={internship?.id ?? Math.random()}
                          className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-6 shadow-2xl hover:border-blue-500/30 hover:shadow-blue-500/10 transition-all duration-300 group"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                                {internship?.title ?? 'Internship Opportunity'}
                              </h3>
                              <p className="text-sm text-gray-400 mt-1">{internship?.company ?? 'Company'}</p>
                            </div>
                          </div>

                          <div className="space-y-3 mb-5">
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-gray-500">Match Score</span>
                              <div className="flex items-center space-x-2">
                                <div className="w-16 h-1.5 bg-white/[0.05] rounded-full overflow-hidden border border-white/5">
                                  <div
                                    className="h-full bg-gradient-to-r from-green-500 to-blue-500"
                                    style={{ width: `${(internship?.matchScore ?? 0)}%` }}
                                  />
                                </div>
                                <span className="text-sm font-semibold text-green-400">
                                  {internship?.matchScore ?? 0}%
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Location</p>
                                <p className="text-sm font-medium text-gray-300">
                                  {internship?.location ?? 'Location TBD'}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Category</p>
                                <p className="text-sm font-medium text-gray-300">
                                  {internship?.category ?? 'Tech'}
                                </p>
                              </div>
                            </div>
                          </div>

                          <button className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]">
                            View Details
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skill Gap Analysis */}
                {data?.skillGaps && data.skillGaps.length > 0 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                      Skill Gap Analysis
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      {(data?.skillGaps ?? []).map((gap, idx) => {
                        const gapImportance = gap?.importance ?? 'medium';
                        const importanceDisplay =
                          gapImportance.charAt(0).toUpperCase() + gapImportance.slice(1);
                        return (
                          <div
                            key={idx}
                            className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-6 shadow-2xl hover:border-purple-500/30 hover:shadow-purple-500/10 transition-all duration-300"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <h3 className="text-base sm:text-lg font-semibold text-white">
                                {gap?.skill ?? 'Skill'}
                              </h3>
                              <span
                                className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                  gapImportance === 'high'
                                    ? 'bg-red-950/40 text-red-300 border border-red-500/20'
                                    : gapImportance === 'medium'
                                    ? 'bg-yellow-950/40 text-yellow-300 border border-yellow-500/20'
                                    : 'bg-blue-950/40 text-blue-300 border border-blue-500/20'
                                }`}
                              >
                                {importanceDisplay}
                              </span>
                            </div>
                            <p className="text-sm text-gray-400 leading-relaxed">
                              {gap?.recommendation ?? 'Learn this skill to improve your profile.'}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Trending Skills */}
                {data?.trendingSkills && data.trendingSkills.length > 0 && (
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-6">
                      Trending Skills in {targetDomain}
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      {(data?.trendingSkills ?? []).map((skillData, idx) => {
                        const demandScore = skillData?.demandScore ?? 0;
                        const trendPercentage = skillData?.trendPercentage ?? 0;
                        return (
                          <div
                            key={idx}
                            className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl hover:border-indigo-500/30 hover:shadow-indigo-500/10 transition-all duration-300 group text-center"
                          >
                            <h3 className="text-base sm:text-lg font-semibold text-white mb-4 group-hover:text-indigo-300 transition-colors">
                              {skillData?.skill ?? 'Trending Skill'}
                            </h3>
                            <div className="space-y-3">
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Demand Score</p>
                                <p className="text-2xl sm:text-3xl font-bold text-blue-400">
                                  {demandScore}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-gray-500 mb-1">Trend</p>
                                <p
                                  className={`text-lg font-semibold ${
                                    trendPercentage >= 0
                                      ? 'text-green-400'
                                      : 'text-red-400'
                                  }`}
                                >
                                  {trendPercentage >= 0 ? '+' : ''}
                                  {trendPercentage}%
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Empty State */}
          {!submitted && (
            <section className="px-4 sm:px-6 lg:px-8 pb-12 lg:pb-20">
              <div className="max-w-3xl mx-auto text-center">
                <div className="backdrop-blur-xl bg-white/[0.03] border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl">
                  <p className="text-gray-400 text-base sm:text-lg">
                    Enter your skills and select your target domain to get personalized career recommendations.
                  </p>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
