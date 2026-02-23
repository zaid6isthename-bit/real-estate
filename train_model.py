import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, r2_score
import pickle
import os

def train():
    # 1. Load data
    df = pd.read_csv('cleaned_navi_mumbai_data.csv')
    
    # 2. Preprocess locations
    location_stats = df['location'].value_counts()
    locations_less_than_10 = location_stats[location_stats <= 10]
    df['location'] = df['location'].apply(lambda x: 'other' if x in locations_less_than_10 else x)
    
    # 3. Handle outliers (simple IQR)
    # Price per sqft can be a good metric for outliers
    df['price_per_sqft'] = (df['price'] * 100000) / df['area']
    q1 = df['price_per_sqft'].quantile(0.25)
    q3 = df['price_per_sqft'].quantile(0.75)
    iqr = q3 - q1
    lower_bound = q1 - 1.5 * iqr
    upper_bound = q3 + 1.5 * iqr
    
    df = df[(df['price_per_sqft'] >= lower_bound) & (df['price_per_sqft'] <= upper_bound)]
    df = df.drop(columns=['price_per_sqft'])
    
    # 4. Feature Engineering: One-hot encode location
    dummies = pd.get_dummies(df['location'])
    df = pd.concat([df, dummies.drop('other', axis='columns')], axis='columns')
    df = df.drop('location', axis='columns')
    
    # 5. Split data
    X = df.drop('price', axis='columns')
    y = df['price']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # 6. Train model
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # 7. Evaluate
    y_pred = model.predict(X_test)
    print(f"R2 Score: {r2_score(y_test, y_pred):.4f}")
    print(f"MAE: {mean_absolute_error(y_test, y_pred):.4f} Lakhs")
    
    # 8. Save model and metadata
    metadata = {
        'columns': X.columns.tolist()
    }
    
    if not os.path.exists('backend'):
        os.makedirs('backend')
        
    with open('backend/model.pkl', 'wb') as f:
        pickle.dump(model, f)
        
    with open('backend/metadata.pkl', 'wb') as f:
        pickle.dump(metadata, f)
        
    print("Model and metadata saved to backend folder.")

if __name__ == "__main__":
    train()
