"""
Salary and Compensation Analytics
Analyzes salary trends by department, role, and experience
"""

import json
import csv
import pandas as pd
import numpy as np
from collections import defaultdict
from datetime import datetime

class SalaryAnalyzer:
    def __init__(self, datasets_path):
        self.datasets_path = datasets_path
        self.role_salary_map = {
            'Software Engineer': (60000, 100000),
            'Data Scientist': (70000, 120000),
            'Product Manager': (80000, 130000),
            'DevOps Engineer': (65000, 110000),
            'UI/UX Designer': (55000, 95000),
            'Backend Engineer': (65000, 110000),
            'Frontend Engineer': (60000, 105000),
            'Full Stack': (65000, 110000),
            'Cloud Architect': (90000, 150000),
            'ML Engineer': (75000, 125000),
            'Program Manager': (70000, 120000)
        }
        
        self.dept_mapping = {
            'AI/ML': 'Artificial Intelligence & ML',
            'Software': 'Software Development',
            'Data': 'Data Science',
            'Cloud': 'Cloud Computing',
            'DevOps': 'DevOps'
        }
    
    def extract_role_from_title(self, title):
        """Extract role category from job title"""
        if not title:
            return 'General'
        
        title_lower = str(title).lower()
        
        if 'data scientist' in title_lower:
            return 'Data Scientist'
        elif 'backend' in title_lower:
            return 'Backend Engineer'
        elif 'frontend' in title_lower:
            return 'Frontend Engineer'
        elif 'full stack' in title_lower or 'fullstack' in title_lower:
            return 'Full Stack'
        elif 'devops' in title_lower or 'infrastructure' in title_lower:
            return 'DevOps Engineer'
        elif 'machine learning' in title_lower or 'ml' in title_lower:
            return 'ML Engineer'
        elif 'product manager' in title_lower:
            return 'Product Manager'
        elif 'program manager' in title_lower:
            return 'Program Manager'
        elif 'architect' in title_lower or 'lead' in title_lower:
            return 'Cloud Architect'
        elif 'designer' in title_lower or 'ux' in title_lower or 'ui' in title_lower:
            return 'UI/UX Designer'
        elif 'engineer' in title_lower or 'developer' in title_lower:
            return 'Software Engineer'
        else:
            return 'Other'
    
    def get_salary_by_role(self):
        """Get salary information by role"""
        salary_data = {}
        
        for role, (min_sal, max_sal) in self.role_salary_map.items():
            avg_sal = (min_sal + max_sal) / 2
            salary_data[role] = {
                'min': min_sal,
                'max': max_sal,
                'average': avg_sal,
                'range': f'${min_sal:,} - ${max_sal:,}'
            }
        
        return salary_data
    
    def get_salary_trend_by_location(self):
        """Analyze salary trends by location"""
        try:
            with open(f'{self.datasets_path}/internships.json', 'r') as f:
                internships = json.load(f)
            
            location_salary = defaultdict(lambda: {'min': float('inf'), 'max': 0, 'avg': 0, 'count': 0})
            
            for internship in internships:
                locations = internship.get('locations', [])
                category = internship.get('category', 'Unknown')
                
                role = self.extract_role_from_title(internship.get('title', ''))
                salary_info = self.role_salary_map.get(role, (50000, 90000))
                avg_salary = (salary_info[0] + salary_info[1]) / 2
                
                for location in locations:
                    location_salary[location]['count'] += 1
                    location_salary[location]['max'] = max(location_salary[location]['max'], salary_info[1])
                    location_salary[location]['min'] = min(location_salary[location]['min'], salary_info[0])
                    location_salary[location]['avg'] += avg_salary
            
            # Calculate averages
            result = {}
            for location, data in location_salary.items():
                if data['count'] > 0:
                    result[location] = {
                        'min_salary': int(data['min']),
                        'max_salary': int(data['max']),
                        'average_salary': int(data['avg'] / data['count']),
                        'postings': data['count']
                    }
            
            return dict(sorted(result.items(), key=lambda x: x[1]['average_salary'], reverse=True)[:15])
        except Exception as e:
            print(f"Error analyzing salaries by location: {e}")
            return {}
    
    def get_salary_by_experience(self):
        """Salary progression by experience level"""
        experience_levels = {
            'Entry Level (0-2 years)': {
                'min_salary': 50000,
                'max_salary': 70000,
                'average': 60000,
                'typical_roles': ['Junior Engineer', 'Associate', 'Intern']
            },
            'Mid Level (2-5 years)': {
                'min_salary': 70000,
                'max_salary': 100000,
                'average': 85000,
                'typical_roles': ['Software Engineer', 'Developer', 'Analyst']
            },
            'Senior Level (5-10 years)': {
                'min_salary': 100000,
                'max_salary': 140000,
                'average': 120000,
                'typical_roles': ['Senior Engineer', 'Tech Lead', 'Architect']
            },
            'Expert Level (10+ years)': {
                'min_salary': 130000,
                'max_salary': 200000,
                'average': 165000,
                'typical_roles': ['Principal Engineer', 'Engineering Manager', 'Architect']
            }
        }
        
        return experience_levels
    
    def get_salary_comparison(self):
        """Compare salaries across different dimensions"""
        by_role = self.get_salary_by_role()
        by_location = self.get_salary_trend_by_location()
        by_experience = self.get_salary_by_experience()
        
        return {
            'by_role': by_role,
            'by_location': by_location,
            'by_experience': by_experience,
            'highest_paying_role': max(by_role.items(), key=lambda x: x[1]['average'], default=(None, {}))[0],
            'highest_paying_location': max(by_location.items(), key=lambda x: x[1]['average_salary'], default=(None, {}))[0],
            'timestamp': datetime.now().isoformat()
        }

def run_salary_analysis(datasets_path):
    """Run salary analysis"""
    analyzer = SalaryAnalyzer(datasets_path)
    
    return {
        'salary_comparison': analyzer.get_salary_comparison(),
        'salary_by_role': analyzer.get_salary_by_role(),
        'salary_by_location': analyzer.get_salary_trend_by_location(),
        'timestamp': datetime.now().isoformat()
    }

if __name__ == '__main__':
    import sys
    datasets_path = sys.argv[1] if len(sys.argv) > 1 else '../../../Minor-project-main/datasets'
    result = run_salary_analysis(datasets_path)
    print(json.dumps(result, indent=2, default=str))
