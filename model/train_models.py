import pandas as pd
import numpy as np
import joblib

from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
from xgboost import XGBRegressor

# =========================
# LOAD DATA
# =========================
df = pd.read_csv('../data/Delhi.csv')
df.columns = df.columns.str.strip()

# =========================
# CLEAN LOCATION
# =========================
df['Location'] = df['Location'].str.strip().str.lower()

# =========================
# HANDLE MISSING VALUES
# =========================
df = df.fillna(0)

# =========================
# REMOVE OUTLIERS
# =========================
df = df[(df['Price'] > 1e5) & (df['Price'] < 5e8)]
df = df[(df['Area'] > 100) & (df['Area'] < 10000)]

print("After cleaning:", df.shape)

# =========================
# FEATURE ENGINEERING
# =========================

# Amenities score
df['AmenitiesScore'] = (
    df['Gymnasium'] +
    df['SwimmingPool'] +
    df['LiftAvailable'] +
    df['24X7Security'] +
    df['PowerBackup'] +
    df['CarParking']
)

# Area per bedroom
df['AreaPerBedroom'] = df['Area'] / (df['No. of Bedrooms'] + 1)

# Location encoding (LOG BASED)
df['LocationEncoded'] = df.groupby('Location')['Price'].transform(
    lambda x: np.log1p(x).mean()
)

# =========================
# FINAL FEATURES
# =========================
features = [
    'Area',
    'No. of Bedrooms',
    'Resale',
    'AmenitiesScore',
    'AreaPerBedroom',
    'LocationEncoded'
]

X = df[features]
y = np.log1p(df['Price'])

# =========================
# TRAIN TEST SPLIT
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# =========================
# MODEL
# =========================
model = XGBRegressor(
    n_estimators=300,
    learning_rate=0.05,
    max_depth=6,
    subsample=0.8,
    colsample_bytree=0.8,
    random_state=42
)

model.fit(X_train, y_train)

# =========================
# EVALUATION
# =========================
y_pred = model.predict(X_test)

rmse = np.sqrt(mean_squared_error(y_test, y_pred))
r2 = r2_score(y_test, y_pred)

print("\n📊 FINAL MODEL PERFORMANCE:")
print(f"RMSE: {rmse:.4f}")
print(f"R2 Score: {r2:.4f}")

# =========================
# SAVE MODEL
# =========================
joblib.dump(model, '../model/best_model.pkl')

print("\n✅ Model saved successfully!")