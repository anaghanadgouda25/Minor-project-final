/**
 * Analytics Routes
 * Endpoints for trending analysis, placement predictions, and salary insights
 */

const express = require('express');
const router = express.Router();
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

// Import MongoDB models
const Paper = require('../models/Paper');

// Path to Python scripts
const pythonScriptsDir = path.join(__dirname, '../analytics/python_scripts');
const cacheDir = path.join(__dirname, '../analytics/cache');
const datasetsPath = path.join(__dirname, '../../Minor-project-main/datasets');

// Ensure cache directory exists
if (!fs.existsSync(cacheDir)) {
  fs.mkdirSync(cacheDir, { recursive: true });
}

/**
 * Helper function to run Python scripts
 */
function runPythonScript(scriptName, args = []) {
  return new Promise((resolve, reject) => {
    const pythonPath = process.env.PYTHON_PATH || 'python';
    const scriptPath = path.join(pythonScriptsDir, `${scriptName}.py`);
    
    const python = spawn(pythonPath, [scriptPath, ...args]);
    
    let stdout = '';
    let stderr = '';
    
    // Set timeout
    const timeout = setTimeout(() => {
      python.kill();
      reject(new Error('Python script timeout'));
    }, 30000);

    
    
    python.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    python.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    python.on('close', (code) => {
      clearTimeout(timeout);
      
      if (code !== 0) {
        reject(new Error(`Python script failed: ${stderr}`));
      } else {
        try {
  console.log("========== RAW PYTHON OUTPUT ==========");
  console.log(stdout);
  console.log("======================================");

  const result = JSON.parse(stdout);
  resolve(result);
} catch (e) {
  console.log("========== RAW PYTHON OUTPUT ==========");
  console.log(stdout);
  console.log("======================================");

  reject(new Error(`Failed to parse Python output: ${e.message}`));
}
      }
    });
  });
}

/**
 * Helper function to manage cache
 */
function getCachePath(cacheName) {
  return path.join(cacheDir, `${cacheName}.json`);
}

function isCacheValid(cacheName, maxAgeHours = 24) {
  const cachePath = getCachePath(cacheName);
  
  if (!fs.existsSync(cachePath)) {
    return false;
  }
  
  const stats = fs.statSync(cachePath);
  const ageHours = (Date.now() - stats.mtime) / (1000 * 60 * 60);
  
  return ageHours < maxAgeHours;
}

function getCachedData(cacheName) {
  const cachePath = getCachePath(cacheName);
  
  if (fs.existsSync(cachePath)) {
    try {
      const data = fs.readFileSync(cachePath, 'utf-8');
      return JSON.parse(data);
    } catch (e) {
      console.error(`Error reading cache ${cacheName}:`, e);
      return null;
    }
  }
  
  return null;
}

function saveTocache(cacheName, data) {
  try {
    const cachePath = getCachePath(cacheName);
    fs.writeFileSync(cachePath, JSON.stringify(data, null, 2));
    return true;
  } catch (e) {
    console.error(`Error saving cache ${cacheName}:`, e);
    return false;
  }
}

/**
 * Domain keywords for research categorization
 */
const DOMAIN_KEYWORDS = {
  'AI/ML': ['machine learning', 'deep learning', 'artificial intelligence', 'neural network', 'llm', 'generative ai', 'nlp', 'computer vision', 'transformer', 'lstm'],
  'Data Science': ['data science', 'analytics', 'data mining', 'prediction', 'statistical', 'big data', 'data analysis', 'modeling'],
  'Cloud Computing': ['cloud', 'aws', 'azure', 'gcp', 'distributed systems', 'microservices', 'kubernetes', 'containerization'],
  'Cybersecurity': ['cybersecurity', 'security', 'encryption', 'authentication', 'penetration', 'vulnerability', 'intrusion', 'cryptography'],
  'Blockchain': ['blockchain', 'smart contract', 'web3', 'cryptocurrency', 'consensus', 'decentralized', 'ethereum'],
  'IoT': ['internet of things', 'iot', 'sensors', 'iot devices', 'embedded', 'smart devices', 'edge computing']
};

/**
 * Extract domains from text by keyword matching
 */
function extractDomainsFromText(text) {
  if (!text) return [];
  
  const lowerText = text.toLowerCase();
  const foundDomains = new Set();
  
  Object.entries(DOMAIN_KEYWORDS).forEach(([domain, keywords]) => {
    keywords.forEach(keyword => {
      if (lowerText.includes(keyword)) {
        foundDomains.add(domain);
      }
    });
  });
  
  return Array.from(foundDomains);
}

/**
 * Analyze paper trends from MongoDB
 */
async function analyzePaperTrends() {
  try {
    // Fetch all published papers
    const papers = await Paper.find({status: { $in: ['approved', 'published'] }})
    
    if (papers.length === 0) {
      return {
        yearWiseTrends: [],
        domainCounts: {},
        growthPercentages: {},
        topEmergingDomains: [],
        insights: [],
        recommendations: []
      };
    }

    // Group papers by year
    const yearGroups = {};
    const domainYearCounts = {}; // domain -> { year -> count }
    const globalDomainCounts = {};

    papers.forEach(paper => {
      const year = paper.year || new Date().getFullYear();
      const text = `${paper.title} ${paper.abstract || ''}`;
      const domains = extractDomainsFromText(text);

      // Track global domain counts
      domains.forEach(domain => {
        globalDomainCounts[domain] = (globalDomainCounts[domain] || 0) + 1;
        if (!domainYearCounts[domain]) domainYearCounts[domain] = {};
        domainYearCounts[domain][year] = (domainYearCounts[domain][year] || 0) + 1;
      });

      if (!yearGroups[year]) yearGroups[year] = [];
      yearGroups[year].push({ domains });
    });

    // Build year-wise trends array for line chart
    const sortedYears = Object.keys(yearGroups).map(Number).sort((a, b) => a - b);
    const yearWiseTrends = sortedYears.map(year => {
      const dataPoint = { year };
      Object.keys(DOMAIN_KEYWORDS).forEach(domain => {
        dataPoint[domain] = domainYearCounts[domain]?.[year] || 0;
      });
      return dataPoint;
    });

    // Calculate growth percentages (comparing first vs last year)
    const growthPercentages = {};
    if (sortedYears.length >= 2) {
      const firstYear = sortedYears[0];
      const lastYear = sortedYears[sortedYears.length - 1];

      Object.keys(DOMAIN_KEYWORDS).forEach(domain => {
        const firstCount = domainYearCounts[domain]?.[firstYear] || 0;
        const lastCount = domainYearCounts[domain]?.[lastYear] || 0;
        
        if (firstCount > 0) {
          growthPercentages[domain] = Math.round(((lastCount - firstCount) / firstCount) * 100);
        } else if (lastCount > 0) {
          growthPercentages[domain] = 100;
        } else {
          growthPercentages[domain] = 0;
        }
      });
    }

    // Top emerging domains (sorted by count)
    const topEmergingDomains = Object.entries(globalDomainCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([domain, count], index) => ({
        rank: index + 1,
        domain,
        papers: count,
        growth: growthPercentages[domain] || 0
      }));

    // Generate insights
    const insights = generateInsights(globalDomainCounts, growthPercentages, topEmergingDomains);

    // Generate recommendations
    const recommendations = generateRecommendations(topEmergingDomains, growthPercentages);

    return {
      yearWiseTrends,
      domainCounts: globalDomainCounts,
      growthPercentages,
      topEmergingDomains,
      insights,
      recommendations,
      totalPapersAnalyzed: papers.length,
      yearsSpanned: `${sortedYears[0]} - ${sortedYears[sortedYears.length - 1]}`
    };
  } catch (error) {
    console.error('Error analyzing paper trends:', error);
    throw error;
  }
}

/**
 * Generate AI insights from trend data
 */
function generateInsights(domainCounts, growthPercentages, topEmergingDomains) {
  const insights = [];

  if (topEmergingDomains.length > 0) {
    const topDomain = topEmergingDomains[0];
    insights.push({
      type: 'most_active',
      title: `${topDomain.domain} is the Most Active Research Area`,
      description: `${topDomain.papers} papers published in this domain, dominating the research landscape.`,
      value: topDomain.papers,
      icon: '📊'
    });
  }

  // Growth insights
  Object.entries(growthPercentages).forEach(([domain, growth]) => {
    if (growth > 50) {
      insights.push({
        type: 'rapid_growth',
        title: `Rapid Growth in ${domain}`,
        description: `${domain} research has grown by ${growth}% - indicating strong emerging interest.`,
        value: `+${growth}%`,
        icon: '📈'
      });
    }
  });

  // Emerging domain insight
  const emergingDomains = topEmergingDomains.filter(d => d.growth > 30).slice(0, 2);
  if (emergingDomains.length > 0) {
    const domainList = emergingDomains.map(d => d.domain).join(' and ');
    insights.push({
      type: 'emerging',
      title: `${domainList} Are Rapidly Emerging`,
      description: 'These domains show the highest growth rates and should be on your radar.',
      value: emergingDomains.length,
      icon: '🚀'
    });
  }

  return insights.slice(0, 5); // Limit to top 5 insights
}

/**
 * Generate career recommendations
 */
function generateRecommendations(topEmergingDomains, growthPercentages) {
  const recommendations = topEmergingDomains.slice(0, 3).map((domain, index) => ({
    rank: index + 1,
    domain: domain.domain,
    reason: `${domain.domain} has shown ${growthPercentages[domain.domain]}% growth with ${domain.papers} research papers.`,
    marketValue: domain.growth > 50 ? 'High' : domain.growth > 20 ? 'Growing' : 'Stable',
    skillsToLearn: getSkillsForDomain(domain.domain)
  }));

  return recommendations;
}

/**
 * Get recommended skills for a domain
 */
function getSkillsForDomain(domain) {
  const skillMap = {
    'AI/ML': ['Python', 'TensorFlow', 'PyTorch', 'Deep Learning', 'NLP'],
    'Data Science': ['Python', 'R', 'SQL', 'Tableau', 'Statistical Analysis'],
    'Cloud Computing': ['AWS', 'Docker', 'Kubernetes', 'DevOps', 'Cloud Architecture'],
    'Cybersecurity': ['Penetration Testing', 'Cryptography', 'Network Security', 'Incident Response'],
    'Blockchain': ['Solidity', 'Web3.js', 'Smart Contracts', 'Consensus Algorithms'],
    'IoT': ['Embedded C', 'Arduino', 'MQTT', 'Sensor Integration', 'Edge Computing']
  };

  return skillMap[domain] || [];
}

/**
 * GET /api/analytics/paper-trends
 * Get research trend analysis from MongoDB papers
 */
router.get('/paper-trends', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const cacheName = 'paper_trends_analysis';
    
    // Check cache
    if (!forceRefresh && isCacheValid(cacheName)) {
      const cachedData = getCachedData(cacheName);
      if (cachedData) {
        return res.json({
          success: true,
          data: cachedData,
          cached: true
        });
      }
    }
    
    // Analyze paper trends
    const result = await analyzePaperTrends();
    
    // Save to cache
    saveTocache(cacheName, result);
    
    res.json({
      success: true,
      data: result,
      cached: false
    });
  } catch (error) {
    console.error('Paper trends analysis error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/analytics/trending
 * Get trending technologies and skills analysis
 */
router.get('/trending', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const cacheName = 'trending_analysis';
    
    // Check cache
    if (!forceRefresh && isCacheValid(cacheName)) {
      const cachedData = getCachedData(cacheName);
      if (cachedData) {
        return res.json({
          success: true,
          data: cachedData,
          cached: true
        });
      }
    }
    
    // Run analysis
    const result = await runPythonScript('trending_analysis', [datasetsPath]);
    
    // Save to cache
    saveTocache(cacheName, result);
    
    res.json({
      success: true,
      data: result,
      cached: false
    });
  } catch (error) {
    console.error('Trending analysis error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/analytics/placement
 * Get placement prediction analysis and statistics
 */
router.get('/placement', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const cacheName = 'placement_analysis';
    
    // Check cache
    if (!forceRefresh && isCacheValid(cacheName)) {
      const cachedData = getCachedData(cacheName);
      if (cachedData) {
        return res.json({
          success: true,
          data: cachedData,
          cached: true
        });
      }
    }
    
    // Run analysis
    const result = await runPythonScript('placement_prediction', [datasetsPath]);
    
    // Save to cache
    saveTocache(cacheName, result);
    
    res.json({
      success: true,
      data: result,
      cached: false
    });
  } catch (error) {
    console.error('Placement analysis error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/analytics/salary
 * Get salary trends and compensation analysis
 */
router.get('/salary', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    const cacheName = 'salary_analysis';
    
    // Check cache
    if (!forceRefresh && isCacheValid(cacheName)) {
      const cachedData = getCachedData(cacheName);
      if (cachedData) {
        return res.json({
          success: true,
          data: cachedData,
          cached: true
        });
      }
    }
    
    // Run analysis
    const result = await runPythonScript('salary_analysis', [datasetsPath]);
    
    // Save to cache
    saveTocache(cacheName, result);
    
    res.json({
      success: true,
      data: result,
      cached: false
    });
  } catch (error) {
    console.error('Salary analysis error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/analytics/dashboard
 * Get complete dashboard data (all analytics)
 */
router.get('/dashboard', async (req, res) => {
  try {
    const forceRefresh = req.query.refresh === 'true';
    
    // Get all analytics in parallel
    const [trending, placement, salary] = await Promise.all([
      (async () => {
        const cacheName = 'trending_analysis';
        if (!forceRefresh && isCacheValid(cacheName)) {
          return getCachedData(cacheName) || await runPythonScript('trending_analysis', [datasetsPath]);
        }
        const result = await runPythonScript('trending_analysis', [datasetsPath]);
        saveTocache(cacheName, result);
        return result;
      })(),
      (async () => {
        const cacheName = 'placement_analysis';
        if (!forceRefresh && isCacheValid(cacheName)) {
          return getCachedData(cacheName) || await runPythonScript('placement_prediction', [datasetsPath]);
        }
        const result = await runPythonScript('placement_prediction', [datasetsPath]);
        saveTocache(cacheName, result);
        return result;
      })(),
      (async () => {
        const cacheName = 'salary_analysis';
        if (!forceRefresh && isCacheValid(cacheName)) {
          return getCachedData(cacheName) || await runPythonScript('salary_analysis', [datasetsPath]);
        }
        const result = await runPythonScript('salary_analysis', [datasetsPath]);
        saveTocache(cacheName, result);
        return result;
      })()
    ]);
    
    res.json({
      success: true,
      data: {
        trending,
        placement,
        salary,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Dashboard data error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/analytics/skills-demand
 * Get skill demand forecast
 */
router.get('/skills-demand', async (req, res) => {
  try {
    const cacheName = 'trending_analysis';
    
    let data = getCachedData(cacheName);
    if (!data) {
      data = await runPythonScript('trending_analysis', [datasetsPath]);
      saveTocache(cacheName, data);
    }
    
    const skillDemand = data?.skill_demand || {};
    
    res.json({
      success: true,
      data: skillDemand
    });
  } catch (error) {
    console.error('Skills demand error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/analytics/predict-placement
 * Predict placement for a student
 */
router.post('/predict-placement', async (req, res) => {
  try {
    const studentData = req.body;
    
    // TODO: Implement actual prediction model call
    // For now, return a mock prediction
    const prediction = {
      prediction: 'Placed',
      confidence: 0.78,
      probabilities: {
        placed: 0.78,
        not_placed: 0.22
      },
      factors: {
        cgpa: 'Strong - Above average',
        internships: 'Good - Has relevant experience',
        projects: 'Strong - Multiple projects',
        certifications: 'Excellent - 2+ certifications'
      }
    };
    
    res.json({
      success: true,
      data: prediction
    });
  } catch (error) {
    console.error('Placement prediction error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/analytics/department-wise
 * Get department-wise analytics
 */
router.get('/department-wise', async (req, res) => {
  try {
    const cacheName = 'trending_analysis';
    
    let data = getCachedData(cacheName);
    if (!data) {
      data = await runPythonScript('trending_analysis', [datasetsPath]);
      saveTocache(cacheName, data);
    }
    
    const categoryTrends = data?.category_trends || {};
    
    res.json({
      success: true,
      data: categoryTrends
    });
  } catch (error) {
    console.error('Department-wise analytics error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/analytics/export
 * Export analytics data
 */
router.get('/export', async (req, res) => {
  try {
    const format = req.query.format || 'json'; // json or csv
    
    const dashboardData = await Promise.all([
      (async () => {
        const cacheName = 'trending_analysis';
        return getCachedData(cacheName) || await runPythonScript('trending_analysis', [datasetsPath]);
      })(),
      (async () => {
        const cacheName = 'placement_analysis';
        return getCachedData(cacheName) || await runPythonScript('placement_prediction', [datasetsPath]);
      })(),
      (async () => {
        const cacheName = 'salary_analysis';
        return getCachedData(cacheName) || await runPythonScript('salary_analysis', [datasetsPath]);
      })()
    ]);
    
    const [trending, placement, salary] = dashboardData;
    
    if (format === 'json') {
      res.json({
        success: true,
        data: {
          trending,
          placement,
          salary,
          exportDate: new Date().toISOString()
        }
      });
    } else if (format === 'csv') {
      // Convert to CSV format (simplified)
      let csv = 'Analytics Export Report\n';
      csv += `Export Date: ${new Date().toISOString()}\n\n`;
      csv += 'Trending Skills,' + JSON.stringify(trending?.skill_demand?.top_demanded_skills || {}) + '\n';
      csv += 'Placement Stats,' + JSON.stringify(placement?.statistics || {}) + '\n';
      csv += 'Salary Data,' + JSON.stringify(salary?.salary_comparison?.by_role || {}) + '\n';
      
      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename="analytics-report.csv"');
      res.send(csv);
    } else {
      res.status(400).json({
        success: false,
        error: 'Invalid export format'
      });
    }
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/analytics/cache-clear
 * Clear analytics cache
 */
router.post('/cache-clear', (req, res) => {
  try {
    const cacheName = req.body.cacheName;
    
    if (cacheName) {
      const cachePath = getCachePath(cacheName);
      if (fs.existsSync(cachePath)) {
        fs.unlinkSync(cachePath);
      }
    } else {
      // Clear all caches
      if (fs.existsSync(cacheDir)) {
        fs.readdirSync(cacheDir).forEach(file => {
          if (file.endsWith('.json')) {
            fs.unlinkSync(path.join(cacheDir, file));
          }
        });
      }
    }
    
    res.json({
      success: true,
      message: cacheName ? `Cache ${cacheName} cleared` : 'All caches cleared'
    });
  } catch (error) {
    console.error('Cache clear error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
