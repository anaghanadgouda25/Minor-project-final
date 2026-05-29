"""
Analytics Manager
Orchestrates all analytics and caching
"""

import json
import os
import subprocess
from datetime import datetime, timedelta
from pathlib import Path

class AnalyticsManager:
    def __init__(self, datasets_path, cache_dir):
        self.datasets_path = datasets_path
        self.cache_dir = cache_dir
        self.scripts_dir = os.path.dirname(__file__)
        
        # Ensure cache directory exists
        Path(cache_dir).mkdir(parents=True, exist_ok=True)
    
    def get_cache_path(self, cache_name):
        """Get cache file path"""
        return os.path.join(self.cache_dir, f'{cache_name}.json')
    
    def is_cache_valid(self, cache_name, max_age_hours=24):
        """Check if cache is still valid"""
        cache_path = self.get_cache_path(cache_name)
        
        if not os.path.exists(cache_path):
            return False
        
        file_age = datetime.now() - datetime.fromtimestamp(os.path.getmtime(cache_path))
        return file_age < timedelta(hours=max_age_hours)
    
    def get_cached_data(self, cache_name):
        """Get data from cache"""
        cache_path = self.get_cache_path(cache_name)
        
        if os.path.exists(cache_path):
            try:
                with open(cache_path, 'r') as f:
                    return json.load(f)
            except:
                return None
        return None
    
    def save_to_cache(self, cache_name, data):
        """Save data to cache"""
        cache_path = self.get_cache_path(cache_name)
        
        try:
            with open(cache_path, 'w') as f:
                json.dump(data, f, indent=2, default=str)
            return True
        except:
            return False
    
    def run_python_script(self, script_name):
        """Run Python script and return output"""
        try:
            script_path = os.path.join(self.scripts_dir, f'{script_name}.py')
            result = subprocess.run(
                ['python', script_path, self.datasets_path],
                capture_output=True,
                text=True,
                timeout=30
            )
            
            if result.returncode == 0:
                return json.loads(result.stdout)
            else:
                print(f"Script error: {result.stderr}")
                return None
        except Exception as e:
            print(f"Error running script: {e}")
            return None
    
    def get_trending_analysis(self, force_refresh=False):
        """Get trending analysis with caching"""
        cache_name = 'trending_analysis'
        
        if not force_refresh and self.is_cache_valid(cache_name):
            return self.get_cached_data(cache_name)
        
        data = self.run_python_script('trending_analysis')
        
        if data:
            self.save_to_cache(cache_name, data)
        
        return data
    
    def get_placement_analysis(self, force_refresh=False):
        """Get placement analysis with caching"""
        cache_name = 'placement_analysis'
        
        if not force_refresh and self.is_cache_valid(cache_name):
            return self.get_cached_data(cache_name)
        
        data = self.run_python_script('placement_prediction')
        
        if data:
            self.save_to_cache(cache_name, data)
        
        return data
    
    def get_salary_analysis(self, force_refresh=False):
        """Get salary analysis with caching"""
        cache_name = 'salary_analysis'
        
        if not force_refresh and self.is_cache_valid(cache_name):
            return self.get_cached_data(cache_name)
        
        data = self.run_python_script('salary_analysis')
        
        if data:
            self.save_to_cache(cache_name, data)
        
        return data
    
    def get_all_analytics(self, force_refresh=False):
        """Get all analytics data"""
        return {
            'trending': self.get_trending_analysis(force_refresh),
            'placement': self.get_placement_analysis(force_refresh),
            'salary': self.get_salary_analysis(force_refresh),
            'timestamp': datetime.now().isoformat()
        }
    
    def clear_cache(self, cache_name=None):
        """Clear cache"""
        if cache_name:
            cache_path = self.get_cache_path(cache_name)
            if os.path.exists(cache_path):
                os.remove(cache_path)
                return True
        else:
            # Clear all caches
            for f in os.listdir(self.cache_dir):
                if f.endswith('.json'):
                    os.remove(os.path.join(self.cache_dir, f))
            return True
        
        return False

if __name__ == '__main__':
    import sys
    datasets_path = sys.argv[1] if len(sys.argv) > 1 else '../../../Minor-project-main/datasets'
    cache_dir = '../cache'
    
    manager = AnalyticsManager(datasets_path, cache_dir)
    all_analytics = manager.get_all_analytics(force_refresh=True)
    
    print(json.dumps(all_analytics, indent=2, default=str))
