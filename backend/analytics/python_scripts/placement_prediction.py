"""
Placement Prediction Model
Predicts placement status based on student profile and ML model
"""

import json
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from datetime import datetime
import pickle
import os

class PlacementPredictor:
    def __init__(self, datasets_path):
        self.datasets_path = datasets_path
        self.model = None
        self.scaler = None
        self.le_dict = {}
        self.feature_columns = None

    def train_model(self):
        """Train placement prediction model"""
        try:
            df = pd.read_csv(f'{self.datasets_path}/placementdata.csv')

            # Prepare data
            X = df.drop(['PlacementStatus', 'StudentID'], axis=1)c
            y = df['PlacementStatus']
            
           

            # Encode target
            le = LabelEncoder()
            y_encoded = le.fit_transform(y)

            # Encode categorical features
            # Encode all non-numeric columns
            for col in X.columns:
                if not pd.api.types.is_numeric_dtype(X[col]):
                 X[col] = LabelEncoder().fit_transform(X[col].astype(str))
            
           
            
            # Store feature columns
            self.feature_columns = X.columns.tolist()

            # Split data
            X_train, X_test, y_train, y_test = train_test_split(
                X,
                y_encoded,
                test_size=0.2,
                random_state=42
            )

            # Train model
            self.model = RandomForestClassifier(
                n_estimators=100,
                random_state=42,
                max_depth=10
            )
            
            

            
            
            

            self.model.fit(X_train, y_train)

            test_score = self.model.score(X_test, y_test)

            return {
                'model_trained': True,
                'accuracy': float(test_score),
                'features': self.feature_columns,
                'classes': list(le.classes_)
            }

        except Exception as e:
            import traceback
            traceback.print_exc()

            return {
                'model_trained': False,
                'error': str(e)
            }

    def predict_placement(self, student_data):
        """Predict placement for a student"""
        try:
            if self.model is None:
                result = self.train_model()

                if not result.get('model_trained'):
                    return {
                        'error': 'Model training failed'
                    }

            df = pd.DataFrame([student_data])

            prediction = self.model.predict(df)[0]
            probability = self.model.predict_proba(df)[0]

            return {
                'prediction': 'Placed' if prediction == 1 else 'Not Placed',
                'confidence': float(max(probability)),
                'probabilities': {
                    'placed': float(probability[1]) if len(probability) > 1 else 0,
                    'not_placed': float(probability[0])
                }
            }

        except Exception as e:
            return {
                'error': str(e)
            }

    def get_feature_importance(self):
        """Get feature importance for placement prediction"""

        if self.model is None:
            result = self.train_model()

            if not result.get('model_trained'):
                return {
                    'error': 'Model training failed'
                }

        if not hasattr(self.model, 'feature_importances_'):
            return {
                'error': 'Model not trained properly'
            }

        importances = self.model.feature_importances_

        feature_importance = dict(
            zip(self.feature_columns, importances)
        )

        sorted_importance = sorted(
            feature_importance.items(),
            key=lambda x: x[1],
            reverse=True
        )

        return {
            'feature_importance': dict(sorted_importance[:10]),
            'all_features': dict(sorted_importance)
        }

    def get_placement_statistics(self):
        """Get overall placement statistics"""
        try:
            df = pd.read_csv(f'{self.datasets_path}/placementdata.csv')

            total_students = len(df)
            placed = len(df[df['PlacementStatus'] == 'Placed'])
            not_placed = total_students - placed

            placement_rate = (
                (placed / total_students) * 100
                if total_students > 0 else 0
            )

            placed_df = df[df['PlacementStatus'] == 'Placed']

            avg_cgpa_placed = (
                placed_df['CGPA'].mean()
                if len(placed_df) > 0 else 0
            )

            avg_cgpa_not_placed = (
                df[df['PlacementStatus'] == 'NotPlaced']['CGPA'].mean()
            )

            return {
                'total_students': total_students,
                'placed': placed,
                'not_placed': not_placed,
                'placement_rate': round(placement_rate, 2),
                'avg_cgpa_placed': round(float(avg_cgpa_placed), 2),
                'avg_cgpa_not_placed': round(float(avg_cgpa_not_placed), 2)
            }

        except Exception as e:
            print(f"Error getting statistics: {e}")
            return {}
        
def run_placement_analysis(datasets_path):
    """Run placement prediction analysis"""

    predictor = PlacementPredictor(datasets_path)

    training_result = predictor.train_model()
    stats = predictor.get_placement_statistics()
    importance = predictor.get_feature_importance()

    return {
        'training': training_result,
        'statistics': stats,
        'feature_importance': importance,
        'timestamp': datetime.now().isoformat()
    }



if __name__ == '__main__':
    datasets_path = '../Minor-project-main/datasets'

    result = run_placement_analysis(datasets_path)

    print(json.dumps(result, default=str))