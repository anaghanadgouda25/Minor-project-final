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
