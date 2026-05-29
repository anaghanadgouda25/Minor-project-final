# Analytics Dashboard - Implementation Guide

## Complete Setup Instructions

This guide provides step-by-step instructions to implement the Trend Analysis & Prediction Dashboard.

## Prerequisites

- **Node.js**: v14.0.0 or higher
- **Python**: v3.8 or higher
- **MongoDB**: v4.0 or higher (local or cloud)
- **npm**: v6.0.0 or higher
- **Git**: For version control

## Directory Structure

```
Minor-project/
├── backend/
│   ├── analytics/
│   │   ├── python_scripts/
│   │   │   ├── __init__.py
│   │   │   ├── trending_analysis.py
│   │   │   ├── placement_prediction.py
│   │   │   ├── salary_analysis.py
│   │   │   └── analytics_manager.py
│   │   ├── cache/
│   │   ├── requirements.txt
│   │   ├── README.md
│   │   ├── API_DOCUMENTATION.md
│   │   ├── QUICKSTART.md
│   │   └── IMPLEMENTATION_GUIDE.md (this file)
│   ├── routes/
│   │   └── analytics.js
│   ├── models/
│   ├── middleware/
│   ├── index.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── pages/
│   │   └── analytics/
│   │       ├── index.tsx
│   │       ├── trends.tsx
│   │       ├── placement.tsx
│   │       └── salary.tsx
│   ├── components/
│   ├── styles/
│   ├── package.json
│   └── next.config.ts
└── Minor-project-main/
    └── datasets/
        ├── internships.json
        ├── job_skills.csv
        ├── placementdata.csv
        └── student_data.csv
```

## Phase 1: Backend Setup

### Step 1.1: Install Python Dependencies

```bash
cd backend/analytics

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install requirements
pip install -r requirements.txt

# Verify installation
python -c "import pandas, sklearn, numpy; print('✓ All dependencies installed')"
```

### Step 1.2: Configure Backend Environment

Create `backend/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/analytics-db

# Python Configuration
PYTHON_PATH=python

# Analytics
DATASETS_PATH=../../Minor-project-main/datasets
CACHE_DIR=./analytics/cache

# CORS
FRONTEND_URL=http://localhost:3000
```

### Step 1.3: Update Backend Server

The `backend/routes/analytics.js` file is already created with all endpoints. Verify it's imported in `backend/index.js`:

```javascript
app.use('/api/analytics', require('./routes/analytics'));
```

### Step 1.4: Test Python Scripts

```bash
# Test trending analysis
python analytics/python_scripts/trending_analysis.py ../../Minor-project-main/datasets

# Test placement prediction
python analytics/python_scripts/placement_prediction.py ../../Minor-project-main/datasets

# Test salary analysis
python analytics/python_scripts/salary_analysis.py ../../Minor-project-main/datasets
```

## Phase 2: Frontend Setup

### Step 2.1: Install Frontend Dependencies

```bash
cd frontend

# Install packages
npm install

# Verify recharts is installed
npm list recharts
```

### Step 2.2: Create Environment File

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Step 2.3: Verify Page Structure

The following pages should exist:
- `frontend/pages/analytics/index.tsx` - Main dashboard
- `frontend/pages/analytics/trends.tsx` - Trending technologies
- `frontend/pages/analytics/placement.tsx` - Placement prediction
- `frontend/pages/analytics/salary.tsx` - Salary analysis

## Phase 3: Data Integration

### Step 3.1: Verify Dataset Paths

Check that datasets exist:

```bash
# From backend directory
ls ../../Minor-project-main/datasets/
# Should show: internships.json, job_skills.csv, placementdata.csv
```

### Step 3.2: Validate Data Format

```bash
# Check internships.json (JSON array)
head -20 ../../Minor-project-main/datasets/internships.json

# Check CSV files
head -5 ../../Minor-project-main/datasets/job_skills.csv
head -5 ../../Minor-project-main/datasets/placementdata.csv
```

### Step 3.3: Python Script Validation

Edit `backend/routes/analytics.js` to verify dataset paths:

```javascript
const datasetsPath = path.join(__dirname, '../../Minor-project-main/datasets');
```

## Phase 4: Running the Application

### Step 4.1: Start Backend Server

```bash
cd backend

# Using npm
npm run dev

# Or using node directly
node index.js
```

**Expected output**:
```
Server running on port 5000
MongoDB connected
```

### Step 4.2: Test Backend APIs

```bash
# In a new terminal
curl http://localhost:5000/api/health
# Response: {"status":"ok"}

# Test analytics endpoint
curl http://localhost:5000/api/analytics/dashboard
```

### Step 4.3: Start Frontend

```bash
cd frontend

# Using npm
npm run dev

# Or using yarn
yarn dev
```

**Expected output**:
```
▲ Next.js 14.0.0
- Local:        http://localhost:3000
```

### Step 4.4: Access Dashboard

Open browser: `http://localhost:3000/analytics`

## Phase 5: Testing & Validation

### Test 1: Dashboard Loading

1. Navigate to `http://localhost:3000/analytics`
2. Verify all four tabs load: Overview, Trending, Placement, Salary
3. Check that data displays correctly

### Test 2: Trending Technologies Page

1. Navigate to `/analytics/trends`
2. Verify top 20 skills display
3. Test sorting options
4. Check location analysis

### Test 3: Placement Prediction

1. Navigate to `/analytics/placement`
2. Fill in student profile form
3. Click "Predict Placement"
4. Verify prediction and confidence score

### Test 4: Salary Analysis

1. Navigate to `/analytics/salary`
2. Test different view modes (By Role, By Location, By Experience)
3. Verify charts display salary data

### Test 5: Export Functionality

1. In main dashboard, click "Export JSON"
2. Verify JSON file downloads
3. Click "Export CSV"
4. Verify CSV file downloads

### Test 6: Refresh & Caching

1. Click "Refresh" button
2. Verify loading state appears
3. Check that new data loads

## Phase 6: Customization

### Adding New Analysis

1. **Create Python Script**:
```python
# backend/analytics/python_scripts/my_analysis.py
import json

def run_analysis(datasets_path):
    return {
        'data': 'your analysis results',
        'timestamp': datetime.now().isoformat()
    }
```

2. **Add API Endpoint**:
```javascript
// backend/routes/analytics.js
router.get('/my-analysis', async (req, res) => {
  // Implementation
});
```

3. **Create Frontend Page**:
```typescript
// frontend/pages/analytics/my-page.tsx
export default function MyAnalysis() {
  // Component code
}
```

### Modifying Chart Colors

Edit chart component:
```typescript
const COLORS = ['#your-colors'];

<Bar dataKey="data" fill={COLORS[0]} />
```

### Changing Data Display

Customize component props:
```typescript
<BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
```

## Phase 7: Performance Optimization

### Enable Caching

Already implemented with 24-hour cache duration. To adjust:

```javascript
// backend/routes/analytics.js
if (!forceRefresh && isCacheValid(cacheName, 12)) { // 12 hours
```

### Optimize Python Scripts

```python
# Use chunking for large datasets
df = pd.read_csv(file, chunksize=1000)

# Parallel processing
from sklearn.preprocessing import Parallel, delayed
```

### Frontend Optimization

```typescript
// Lazy load components
const Chart = dynamic(() => import('../components/Chart'), { loading: () => <div>Loading...</div> });

// Memoize components
export default React.memo(DashboardComponent);
```

## Phase 8: Deployment

### Backend Deployment (Heroku)

1. Create `Procfile`:
```
web: node backend/index.js
```

2. Deploy:
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Frontend Deployment (Vercel)

1. Configure environment:
```
NEXT_PUBLIC_API_URL=https://your-backend-url
```

2. Deploy:
```bash
vercel deploy --prod
```

### Docker Deployment

1. **Backend Dockerfile**:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY backend .
RUN npm install
RUN pip install -r analytics/requirements.txt
CMD ["npm", "start"]
```

2. **Build and Run**:
```bash
docker build -t analytics-backend .
docker run -p 5000:5000 analytics-backend
```

## Troubleshooting

### Issue: Python script timeout

**Solution**:
```javascript
// Increase timeout
const timeout = setTimeout(() => {
  python.kill();
  reject(new Error('Python script timeout'));
}, 60000); // 60 seconds
```

### Issue: Memory leak in large dataset processing

**Solution**:
```python
# Process in chunks
for chunk in pd.read_csv('large_file.csv', chunksize=5000):
    process_chunk(chunk)
    del chunk  # Explicitly free memory
```

### Issue: CORS errors

**Solution**:
```javascript
// Ensure CORS is configured
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
```

### Issue: Missing datasets

**Solution**:
```bash
# Check dataset paths
echo $PWD
ls ../../Minor-project-main/datasets/

# Update path if needed in analytics.js
```

## Maintenance

### Regular Tasks

- **Weekly**: Clear cache manually if needed
- **Monthly**: Review performance metrics
- **Quarterly**: Update dependencies
- **Annually**: Archive old data

### Monitoring

Monitor these endpoints for performance:

```bash
# Check response times
time curl http://localhost:5000/api/analytics/dashboard

# Monitor cache usage
ls -lh backend/analytics/cache/
```

## Documentation Links

- **API Documentation**: `backend/analytics/API_DOCUMENTATION.md`
- **Quick Start**: `backend/analytics/QUICKSTART.md`
- **Main README**: `backend/analytics/README.md`
- **Recharts Docs**: https://recharts.org/
- **scikit-learn Docs**: https://scikit-learn.org/

## Support Channels

For issues:
1. Check troubleshooting section above
2. Review console logs and error messages
3. Check API documentation
4. Review Python script output

## Next Steps

1. ✅ Complete setup using this guide
2. ✅ Test all features thoroughly
3. ✅ Customize as needed
4. ✅ Deploy to production
5. ✅ Monitor and maintain

---

**Dashboard Setup Complete!**  
Access at: `http://localhost:3000/analytics`

Happy analyzing! 📊
