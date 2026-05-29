# Analytics API Documentation

## Overview

The Analytics API provides comprehensive endpoints for trend analysis, placement prediction, and salary insights. All endpoints return JSON responses and support real-time caching.

## Base URL

```
http://localhost:5000/api/analytics
```

## Response Format

All responses follow this format:

```json
{
  "success": true/false,
  "data": { ... },
  "error": "error message (if any)",
  "cached": true/false
}
```

## Endpoints

### 1. Dashboard - Complete Analytics

**Endpoint**: `GET /api/analytics/dashboard`

**Description**: Returns complete dashboard data including trending, placement, and salary analytics.

**Query Parameters**:
- `refresh` (optional): `true` to force cache refresh

**Response**:
```json
{
  "success": true,
  "data": {
    "trending": {
      "skill_demand": { ... },
      "category_trends": { ... }
    },
    "placement": {
      "statistics": { ... },
      "feature_importance": { ... }
    },
    "salary": {
      "salary_comparison": { ... }
    },
    "timestamp": "2024-01-15T10:30:00Z"
  },
  "cached": false
}
```

**Example**:
```bash
curl http://localhost:5000/api/analytics/dashboard
curl http://localhost:5000/api/analytics/dashboard?refresh=true
```

---

### 2. Trending Technologies

**Endpoint**: `GET /api/analytics/trending`

**Description**: Get trending technologies, skills demand forecast, and category analysis.

**Response Structure**:
```json
{
  "success": true,
  "data": {
    "skill_demand": {
      "top_demanded_skills": {
        "Python": 45,
        "JavaScript": 38,
        "React": 32
      },
      "timestamp": "2024-01-15T10:30:00Z"
    },
    "category_trends": {
      "category_distribution": {
        "AI/ML": 120,
        "Software": 95,
        "Data Science": 65
      },
      "trending_category": "AI/ML"
    },
    "internship_analysis": {
      "top_skills": { ... },
      "total_internships": 300
    }
  }
}
```

**Example**:
```bash
curl http://localhost:5000/api/analytics/trending
```

---

### 3. Placement Analysis

**Endpoint**: `GET /api/analytics/placement`

**Description**: Get placement statistics and feature importance for prediction.

**Response**:
```json
{
  "success": true,
  "data": {
    "training": {
      "model_trained": true,
      "accuracy": 0.78
    },
    "statistics": {
      "total_students": 150,
      "placed": 98,
      "not_placed": 52,
      "placement_rate": 65.33,
      "avg_cgpa_placed": 7.8,
      "avg_cgpa_not_placed": 6.5
    },
    "feature_importance": {
      "feature_importance": {
        "CGPA": 0.25,
        "Internships": 0.18,
        "AptitudeTestScore": 0.15
      }
    }
  }
}
```

**Example**:
```bash
curl http://localhost:5000/api/analytics/placement
```

---

### 4. Salary Analysis

**Endpoint**: `GET /api/analytics/salary`

**Description**: Get salary information by role, location, and experience level.

**Response**:
```json
{
  "success": true,
  "data": {
    "salary_by_role": {
      "Software Engineer": {
        "min": 60000,
        "max": 100000,
        "average": 80000,
        "range": "$60,000 - $100,000"
      },
      "Data Scientist": {
        "min": 70000,
        "max": 120000,
        "average": 95000,
        "range": "$70,000 - $120,000"
      }
    },
    "salary_by_location": {
      "San Francisco, CA": {
        "min_salary": 85000,
        "max_salary": 130000,
        "average_salary": 107500,
        "postings": 45
      }
    },
    "salary_comparison": {
      "by_experience": {
        "Entry Level (0-2 years)": {
          "min_salary": 50000,
          "max_salary": 70000,
          "average": 60000
        }
      }
    }
  }
}
```

**Example**:
```bash
curl http://localhost:5000/api/analytics/salary
```

---

### 5. Skills Demand Forecast

**Endpoint**: `GET /api/analytics/skills-demand`

**Description**: Get top-demanded skills and their demand metrics.

**Response**:
```json
{
  "success": true,
  "data": {
    "top_demanded_skills": {
      "Python": 450,
      "JavaScript": 380,
      "React": 320,
      "SQL": 310,
      "Java": 290
    },
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

**Example**:
```bash
curl http://localhost:5000/api/analytics/skills-demand
```

---

### 6. Department-wise Analytics

**Endpoint**: `GET /api/analytics/department-wise`

**Description**: Get analytics grouped by department/category.

**Response**:
```json
{
  "success": true,
  "data": {
    "category_distribution": {
      "Software Development": 250,
      "Data Science": 180,
      "Cloud Computing": 160,
      "DevOps": 95
    },
    "trending_category": "Software Development",
    "total_postings": 685,
    "timestamp": "2024-01-15T10:30:00Z"
  }
}
```

**Example**:
```bash
curl http://localhost:5000/api/analytics/department-wise
```

---

### 7. Placement Prediction

**Endpoint**: `POST /api/analytics/predict-placement`

**Description**: Predict placement status for a student based on their profile.

**Request Body**:
```json
{
  "CGPA": 7.8,
  "Internships": 2,
  "Projects": 3,
  "Workshops/Certifications": 2,
  "AptitudeTestScore": 85,
  "SoftSkillsRating": 4.5,
  "ExtracurricularActivities": "Yes",
  "PlacementTraining": "Yes",
  "SSC_Marks": 75,
  "HSC_Marks": 82
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "prediction": "Placed",
    "confidence": 0.85,
    "probabilities": {
      "placed": 0.85,
      "not_placed": 0.15
    },
    "factors": {
      "cgpa": "Strong - Above average",
      "internships": "Good - Has relevant experience",
      "projects": "Strong - Multiple projects"
    }
  }
}
```

**Example**:
```bash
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
    "PlacementTraining": "Yes",
    "SSC_Marks": 75,
    "HSC_Marks": 82
  }'
```

---

### 8. Export Analytics Data

**Endpoint**: `GET /api/analytics/export`

**Description**: Export complete analytics data in JSON or CSV format.

**Query Parameters**:
- `format` (optional): `json` (default) or `csv`

**Response** (JSON format):
```json
{
  "success": true,
  "data": {
    "trending": { ... },
    "placement": { ... },
    "salary": { ... },
    "exportDate": "2024-01-15T10:30:00Z"
  }
}
```

**CSV Format**: Returns a downloadable CSV file

**Example**:
```bash
# JSON export
curl http://localhost:5000/api/analytics/export?format=json > analytics.json

# CSV export
curl http://localhost:5000/api/analytics/export?format=csv > analytics.csv
```

---

### 9. Clear Cache

**Endpoint**: `POST /api/analytics/cache-clear`

**Description**: Clear analytics cache to force fresh data computation.

**Request Body** (optional):
```json
{
  "cacheName": "trending_analysis"  // Optional: clear specific cache
}
```

**Response**:
```json
{
  "success": true,
  "message": "All caches cleared"
}
```

**Example**:
```bash
# Clear all caches
curl -X POST http://localhost:5000/api/analytics/cache-clear

# Clear specific cache
curl -X POST http://localhost:5000/api/analytics/cache-clear \
  -H "Content-Type: application/json" \
  -d '{"cacheName": "trending_analysis"}'
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Invalid parameters provided"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Python script timeout or execution error"
}
```

---

## Rate Limiting & Caching

- **Cache Duration**: 24 hours (default)
- **Force Refresh**: Use `?refresh=true` query parameter
- **Timeout**: 30 seconds per analysis

---

## Authentication

Currently no authentication required. To add authentication:

```javascript
// In analytics.js
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  // Verify token
  next();
};

router.get('/dashboard', authMiddleware, (req, res) => { ... });
```

---

## Performance Tips

1. **Use caching**: Leave `refresh=false` for faster responses
2. **Batch requests**: Get `/dashboard` for all data at once
3. **Schedule refreshes**: Manually refresh during off-peak hours
4. **Monitor logs**: Watch server console for execution times

---

## Integration Examples

### React Component
```typescript
const [data, setData] = useState(null);

useEffect(() => {
  fetch('/api/analytics/dashboard')
    .then(res => res.json())
    .then(result => setData(result.data));
}, []);
```

### Next.js API Route
```typescript
export default async function handler(req, res) {
  const response = await fetch(
  'http://localhost:5000/api/analytics/placement');
  const data = await response.json();
  res.status(200).json(data);
}
```

### Python Client
```python
import requests

response = requests.get('http://localhost:5000/api/analytics/dashboard')
data = response.json()
print(data['data'])
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Timeout errors** | Increase Python script timeout or optimize data |
| **Missing data** | Check if datasets exist in correct path |
| **Incorrect predictions** | Retrain model with fresh data using `cache-clear` |
| **Memory issues** | Reduce dataset size or split into chunks |

---

**API Version**: 1.0  
**Last Updated**: January 2024
