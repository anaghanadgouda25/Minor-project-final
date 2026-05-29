# Quick Start Guide - Analytics Dashboard

## 5-Minute Setup

### Step 1: Install Python Dependencies

```bash
cd backend/analytics
pip install -r requirements.txt
```

Check installation:
```bash
python -c "import pandas; import sklearn; print('✓ Python dependencies installed')"
```

### Step 2: Install Node Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install recharts
```

### Step 3: Start Backend Server

```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

Test backend:
```bash
curl http://localhost:5000/api/health
# Response: {"status":"ok"}
```

### Step 4: Start Frontend

```bash
cd frontend
npm run dev
# App runs on http://localhost:3000
```

### Step 5: Access Dashboard

Open in browser: `http://localhost:3000/analytics`

---

## File Structure Overview

```
📁 backend/
├── 📁 analytics/
│   ├── 📁 python_scripts/
│   │   ├── trending_analysis.py      ← Skill demand analysis
│   │   ├── placement_prediction.py   ← ML prediction model
│   │   ├── salary_analysis.py        ← Compensation analysis
│   │   └── analytics_manager.py      ← Orchestration
│   ├── 📁 cache/                     ← Auto-generated cache files
│   ├── README.md                     ← Documentation
│   └── requirements.txt              ← Python packages
├── 📁 routes/
│   └── analytics.js                  ← API endpoints
└── index.js                          ← Server entry

📁 frontend/
├── 📁 pages/
│   └── 📁 analytics/
│       ├── index.tsx                 ← Main dashboard
│       ├── trends.tsx                ← Trending tech
│       ├── placement.tsx             ← Prediction
│       └── salary.tsx                ← Salary analysis
└── ...
```

---

## Key Features Quick Reference

### 📊 Main Dashboard
- **URL**: `/analytics`
- **Shows**: Overview of all metrics
- **Features**: Filters, charts, export

### 🚀 Trending Technologies
- **URL**: `/analytics/trends`
- **Shows**: Top 20 skills, job locations, categories
- **Features**: Sort options, detailed insights

### 🎓 Placement Prediction
- **URL**: `/analytics/placement`
- **Shows**: Student placement prediction
- **Features**: Interactive form, confidence score, success factors

### 💰 Salary Analysis
- **URL**: `/analytics/salary`
- **Shows**: Salary by role, location, experience
- **Features**: Career progression, comparisons

---

## API Quick Commands

```bash
# Get complete dashboard
curl http://localhost:5000/api/analytics/dashboard

# Get trending skills
curl http://localhost:5000/api/analytics/trending

# Get placement stats
curl http://localhost:5000/api/analytics/placement

# Get salary data
curl http://localhost:5000/api/analytics/salary

# Predict placement
curl -X POST http://localhost:5000/api/analytics/predict-placement \
  -H "Content-Type: application/json" \
  -d '{"CGPA": 7.8, "Internships": 2, "Projects": 3, "AptitudeTestScore": 85, "SoftSkillsRating": 4.5, "ExtracurricularActivities": "Yes", "PlacementTraining": "Yes", "SSC_Marks": 75, "HSC_Marks": 82, "Workshops/Certifications": 2}'

# Export data
curl http://localhost:5000/api/analytics/export?format=json > analytics.json
```

---

## Customization Tips

### 1. Add New Skill Keywords

Edit `backend/analytics/python_scripts/trending_analysis.py`:

```python
self.skill_keywords = {
    'Your Skill': ['keyword1', 'keyword2'],
    # ... existing skills
}
```

### 2. Change Chart Colors

Edit `frontend/pages/analytics/index.tsx`:

```typescript
const COLORS = ['#your-color', '#another-color'];
```

### 3. Adjust Cache Duration

Edit `backend/routes/analytics.js`:

```javascript
if (!forceRefresh && isCacheValid(cacheName, 48)) { // 48 hours
```

### 4. Add New Analysis Type

1. Create Python script: `backend/analytics/python_scripts/your_analysis.py`
2. Add route: `backend/routes/analytics.js`
3. Create page: `frontend/pages/analytics/your-page.tsx`

---

## Troubleshooting

### Python Script Errors

```bash
# Check Python version (need 3.8+)
python --version

# Test pandas import
python -c "import pandas; print(pandas.__version__)"

# Test scikit-learn
python -c "import sklearn; print(sklearn.__version__)"
```

### Node Errors

```bash
# Clear node modules
rm -rf node_modules package-lock.json
npm install

# Check Node version (need 14+)
node --version
```

### Port Already in Use

```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9
```

### No Data Displayed

1. Check browser console for errors
2. Check server terminal for Python errors
3. Force refresh: `/analytics?refresh=true`
4. Clear cache: `POST /api/analytics/cache-clear`
5. Check dataset paths in `analytics.js`

---

## Performance Optimization

### 1. Enable Caching
- Default cache duration: 24 hours
- Automatic cache usage in all endpoints

### 2. Lazy Load Charts
```typescript
const [chartData, setChartData] = useState(null);
useEffect(() => {
  fetchData().then(setChartData);
}, []);
```

### 3. Pagination for Large Lists
```typescript
const [page, setPage] = useState(1);
const itemsPerPage = 10;
const paginatedData = data.slice((page - 1) * itemsPerPage, page * itemsPerPage);
```

---

## Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Configure MongoDB connection
- [ ] Set `PYTHON_PATH` environment variable
- [ ] Install Python dependencies on server
- [ ] Build frontend: `npm run build`
- [ ] Start server: `npm start`
- [ ] Test all API endpoints
- [ ] Verify data exports work

---

## Environment Variables

Create `.env` file in backend:

```
MONGODB_URI=mongodb://localhost:27017/analytics-db
PORT=5000
PYTHON_PATH=python
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

---

## Next Steps

1. **Explore the dashboard**: Navigate through all pages
2. **Test predictions**: Try placement prediction with different values
3. **Export data**: Download analytics reports
4. **Customize**: Modify colors, add more analyses
5. **Deploy**: Push to production server

---

## Support & Resources

- **API Docs**: See `API_DOCUMENTATION.md`
- **Full README**: See `README.md`
- **Dataset Info**: Check `../../Minor-project-main/datasets/`
- **Errors**: Check terminal and browser console

---

**Happy analyzing! 📊**
