# Trend Analysis & Prediction Dashboard

A comprehensive MERN stack application with ML analytics for job market insights, placement predictions, and salary trend analysis.

## 📋 Features

### 1. **Trending Technologies Analysis**
- Identifies most in-demand skills from internship and job postings
- Category-wise distribution (AI/ML, Software, Data Science, etc.)
- Location-based job market analysis
- Real-time skill demand forecasting

### 2. **Placement Prediction**
- ML-powered placement prediction based on student profiles
- Feature importance analysis
- CGPA-based placement success rate analysis
- Student profile assessment with detailed factors

### 3. **Salary & Compensation Analytics**
- Salary ranges by role and experience level
- Location-based salary comparison
- Career progression insights
- Top-paying roles identification

### 4. **Department-wise Analytics**
- Category-wise internship distribution
- Department trends analysis
- Comparative performance metrics

### 5. **Interactive Dashboard**
- Multiple visualization types (Bar charts, Pie charts, Line graphs)
- Real-time data filtering
- Export capabilities (JSON/CSV)
- Responsive design for all devices

## 🛠 Tech Stack

### Backend
- **Node.js/Express** - REST API server
- **Python** - ML analytics and data processing
- **pandas** - Data manipulation
- **scikit-learn** - Machine learning models
- **MongoDB** - Data storage

### Frontend
- **Next.js** - React framework
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Chart.js** (optional) - Additional charts

## 📁 Project Structure

```
backend/
├── analytics/
│   ├── python_scripts/
│   │   ├── trending_analysis.py      # Skill demand analysis
│   │   ├── placement_prediction.py   # ML placement model
│   │   ├── salary_analysis.py        # Compensation analysis
│   │   └── analytics_manager.py      # Orchestration & caching
│   ├── cache/                        # Analytics cache
│   └── requirements.txt
├── routes/
│   ├── analytics.js                  # Analytics API endpoints
│   └── ...
└── index.js

frontend/
├── pages/
│   ├── analytics/
│   │   ├── index.tsx                 # Main dashboard
│   │   ├── trends.tsx                # Trending technologies
│   │   ├── placement.tsx             # Placement prediction
│   │   └── salary.tsx                # Salary analysis
│   └── ...
├── components/
│   ├── ChartCard.tsx
│   ├── MetricCard.tsx
│   └── ...
└── ...
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14+)
- Python (v3.8+)
- MongoDB
- npm or yarn

### Backend Setup

1. **Install Python Dependencies**
```bash
cd backend/analytics
pip install -r requirements.txt
```

2. **Install Node Dependencies**
```bash
cd backend
npm install
```

3. **Configure Environment Variables**
```bash
# .env file
MONGODB_URI=mongodb://localhost:27017/analytics-db
PORT=5000
PYTHON_PATH=python
```

4. **Start Backend Server**
```bash
npm run dev
```

### Frontend Setup

1. **Install Dependencies**
```bash
cd frontend
npm install
```

2. **Install Required Packages**
```bash
npm install recharts next@latest react@latest
```

3. **Start Development Server**
```bash
npm run dev
```

Visit `http://localhost:3000/analytics` to access the dashboard.

## 📊 API Endpoints

### Analytics Endpoints

```
GET /api/analytics/dashboard          # Complete dashboard data
GET /api/analytics/trending           # Trending technologies
GET /api/analytics/placement          # Placement statistics
GET /api/analytics/salary             # Salary information
GET /api/analytics/skills-demand      # Skill demand forecast
GET /api/analytics/department-wise    # Department analytics
GET /api/analytics/export?format=json # Export data

POST /api/analytics/predict-placement # Predict student placement
POST /api/analytics/cache-clear       # Clear cache
```

### Example Request

```bash
# Get trending technologies
curl http://localhost:5000/api/analytics/trending

# Predict placement
curl -X POST http://localhost:5000/api/analytics/predict-placement \
  -H "Content-Type: application/json" \
  -d '{
    "CGPA": 7.8,
    "Internships": 2,
    "Projects": 3,
    "Workshops/Certifications": 2,
    "AptitudeTestScore": 85,
    "SoftSkillsRating": 4.5,
    "ExtracurricularActivities": "Yes",
    "PlacementTraining": "Yes"
  }'

# Export analytics data
curl http://localhost:5000/api/analytics/export?format=json
```

## 🧠 ML Models

### Placement Prediction Model
- **Algorithm**: Random Forest Classifier
- **Input Features**:
  - CGPA (GPA score)
  - Internship count
  - Projects completed
  - Certifications/Workshops
  - Aptitude test score
  - Soft skills rating
  - Extracurricular activities
  - Placement training participation
  - SSC/HSC marks

- **Output**: 
  - Placement prediction (Placed/Not Placed)
  - Confidence score
  - Feature importance

## 📈 Dashboard Pages

### 1. Main Dashboard (`/analytics`)
- Overview of all analytics
- Key metrics and KPIs
- Multiple chart visualizations
- Tab-based navigation

### 2. Trending Technologies (`/analytics/trends`)
- Top 20 in-demand skills
- Location-based job analysis
- Category distribution
- Market insights

### 3. Placement Prediction (`/analytics/placement`)
- Student profile prediction form
- Real-time placement prediction
- Feature importance visualization
- CGPA impact analysis

### 4. Salary Analysis (`/analytics/salary`)
- Salary by role comparison
- Location-based salary analysis
- Experience-level progression
- Career growth insights

## 🔄 Data Pipeline

1. **Data Collection**
   - Internships from `internships.json`
   - Job requirements from `job_skills.csv`
   - Student placement data from `placementdata.csv`

2. **Analysis**
   - Python scripts process datasets
   - Generate insights and predictions
   - Cache results for performance

3. **API Response**
   - Backend serves cached or fresh data
   - Frontend visualizes with Recharts
   - Real-time updates available

## ⚙️ Configuration

### Python Requirements (`requirements.txt`)
```
pandas>=1.3.0
scikit-learn>=1.0.0
numpy>=1.21.0
matplotlib>=3.4.0
```

### Caching Strategy
- Default cache duration: 24 hours
- Manual refresh available via `?refresh=true` query parameter
- Separate caches for each analysis type
- Location: `backend/analytics/cache/`

## 🎨 UI Components

### Metric Cards
- Display KPIs with icons
- Color-coded by metric type
- Hover effects and animations

### Chart Components
- Bar charts for skill demand
- Pie charts for distribution
- Line charts for trends
- Responsive Recharts integration

### Filter System
- Sort options (demand, alphabetical)
- Category filters
- Time-based filters
- Export functionality

## 🔐 Security Considerations

- Input validation on all API endpoints
- Rate limiting on analysis endpoints
- Cache expiration for data freshness
- Secure Python subprocess execution

## 📊 Sample Data

The dashboard works with provided datasets:
- **internships.json**: 100+ internship listings
- **job_skills.csv**: Job requirements and qualifications
- **placementdata.csv**: Student placement records

## 🐛 Troubleshooting

### Python Scripts Not Running
```bash
# Check Python installation
python --version

# Verify pandas and scikit-learn
pip list | grep pandas scikit-learn
```

### Slow Analytics Loading
```bash
# Clear cache and force refresh
POST /api/analytics/cache-clear

# Then refresh dashboard with ?refresh=true
```

### CORS Issues
```javascript
// Already configured in backend
cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000'
})
```

## 🚀 Deployment

### Backend Deployment (Heroku)
```bash
# Add Procfile
web: node backend/index.js

# Deploy
git push heroku main
```

### Frontend Deployment (Vercel)
```bash
# Configure environment
NEXT_PUBLIC_API_URL=https://your-backend-url

# Deploy
vercel deploy
```

## 📚 Learning Resources

- [scikit-learn Documentation](https://scikit-learn.org/)
- [Recharts Documentation](https://recharts.org/)
- [Next.js Guide](https://nextjs.org/learn)
- [Express API Guide](https://expressjs.com/en/4x/api.html)

## 🤝 Contributing

To extend the dashboard:

1. Add new Python analysis scripts in `analytics/python_scripts/`
2. Create API endpoints in `routes/analytics.js`
3. Build frontend pages in `pages/analytics/`
4. Update this README with new features

## 📝 License

MIT License - feel free to use and modify

## 👥 Support

For issues or questions:
- Check the troubleshooting section
- Review API documentation
- Check browser console for client-side errors
- Check terminal for server-side errors

---

**Built with ❤️ for career analytics and placement insights**
