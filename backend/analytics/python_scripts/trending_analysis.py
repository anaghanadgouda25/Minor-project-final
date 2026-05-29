"""
Trending Technologies and Skills Analysis
Analyzes job postings and internships to identify trending technologies
"""

import json
import csv
import pandas as pd
from collections import Counter
from datetime import datetime
import re

class TrendingAnalyzer:
    def __init__(self, datasets_path):
        self.datasets_path = datasets_path
        self.skill_keywords = {
            'Python': ['python', 'py'],
            'JavaScript': ['javascript', 'js', 'typescript', 'ts'],
            'React': ['react', 'reactjs'],
            'Node.js': ['node.js', 'nodejs', 'node'],
            'Java': ['java'],
            'SQL': ['sql', 'mysql', 'postgresql'],
            'Cloud': ['aws', 'azure', 'gcp', 'cloud', 'lambda'],
            'Docker': ['docker', 'container'],
            'Kubernetes': ['kubernetes', 'k8s', 'kube'],
            'AI/ML': ['machine learning', 'ml', 'artificial intelligence', 'ai', 'deep learning'],
            'Data Science': ['data science', 'analytics', 'big data'],
            'DevOps': ['devops', 'ci/cd', 'jenkins', 'gitlab'],
            'GraphQL': ['graphql'],
            'REST': ['rest', 'api'],
            'MongoDB': ['mongodb', 'nosql'],
            'Next.js': ['next.js', 'nextjs', 'next']
        }
    
    def extract_skills_from_text(self, text):
        """Extract skill mentions from text"""
        if not text:
            return []
        text_lower = str(text).lower()
        found_skills = []
        for skill, keywords in self.skill_keywords.items():
            for keyword in keywords:
                if keyword in text_lower:
                    found_skills.append(skill)
                    break
        return list(set(found_skills))
    
    def analyze_internships(self):
        """Analyze trending technologies in internship postings"""
        try:
            with open(f'{self.datasets_path}/internships.json', 'r') as f:
                internships = json.load(f)
            
            skill_count = Counter()
            category_count = Counter()
            location_count = Counter()
            
            for internship in internships:
                category = internship.get('category', 'Unknown')
                category_count[category] += 1
                
                # Extract skills from title and category
                title = internship.get('title', '')
                skills = self.extract_skills_from_text(title)
                for skill in skills:
                    skill_count[skill] += 1
                
                # Count locations
                locations = internship.get('locations', [])
                for loc in locations:
                    location_count[loc] += 1
            
            return {
                'top_skills': dict(skill_count.most_common(15)),
                'top_categories': dict(category_count.most_common(10)),
                'top_locations': dict(location_count.most_common(10)),
                'total_internships': len(internships)
            }
        except Exception as e:
            print(f"Error analyzing internships: {e}")
            return {}
    
    def analyze_job_skills(self):
        """Analyze job requirements and skill demand"""
        try:
            df = pd.read_csv(f'{self.datasets_path}/job_skills.csv')
            
            skill_count = Counter()
            category_count = Counter()
            location_count = Counter()
            
            # Analyze titles and qualifications
            for idx, row in df.iterrows():
                # Extract skills from title
                title = str(row.get('Title', ''))
                skills = self.extract_skills_from_text(title)
                for skill in skills:
                    skill_count[skill] += 1
                
                # Extract from qualifications
                min_qual = str(row.get('Minimum Qualifications', ''))
                pref_qual = str(row.get('Preferred Qualifications', ''))
                all_qual = min_qual + ' ' + pref_qual
                skills = self.extract_skills_from_text(all_qual)
                for skill in skills:
                    skill_count[skill] += 1
                
                # Count categories
                category = row.get('Category', 'Unknown')
                category_count[category] += 1
                
                # Count locations
                location = row.get('Location', 'Unknown')
                location_count[location] += 1
            
            return {
                'top_skills': dict(skill_count.most_common(15)),
                'top_categories': dict(category_count.most_common(10)),
                'top_locations': dict(location_count.most_common(10)),
                'total_jobs': len(df)
            }
        except Exception as e:
            print(f"Error analyzing job skills: {e}")
            return {}
    
    def get_skill_demand_forecast(self):
        """Generate skill demand forecast"""
        internship_analysis = self.analyze_internships()
        job_analysis = self.analyze_job_skills()
        
        # Combine analyses
        combined_skills = {}
        
        for skill, count in internship_analysis.get('top_skills', {}).items():
            combined_skills[skill] = combined_skills.get(skill, 0) + count
        
        for skill, count in job_analysis.get('top_skills', {}).items():
            combined_skills[skill] = combined_skills.get(skill, 0) + count
        
        # Sort and return
        sorted_skills = sorted(combined_skills.items(), key=lambda x: x[1], reverse=True)[:20]
        
        return {
            'top_demanded_skills': dict(sorted_skills),
            'timestamp': datetime.now().isoformat()
        }
    
    def get_category_trends(self):
        """Analyze trends by category (AI/ML, Software, etc.)"""
        internship_analysis = self.analyze_internships()
        
        categories = internship_analysis.get('top_categories', {})
        
        return {
            'category_distribution': categories,
            'trending_category': max(categories, key=categories.get) if categories else None,
            'total_postings': internship_analysis.get('total_internships', 0),
            'timestamp': datetime.now().isoformat()
        }

def run_trending_analysis(datasets_path):
    """Run all trending analyses"""
    analyzer = TrendingAnalyzer(datasets_path)
    
    return {
        'skill_demand': analyzer.get_skill_demand_forecast(),
        'category_trends': analyzer.get_category_trends(),
        'internship_analysis': analyzer.analyze_internships(),
        'job_analysis': analyzer.analyze_job_skills()
    }

if __name__ == '__main__':
    import sys
    datasets_path = sys.argv[1] if len(sys.argv) > 1 else '../../../Minor-project-main/datasets'
    result = run_trending_analysis(datasets_path)
    print(json.dumps(result, indent=2))
