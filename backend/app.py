from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import pandas as pd

app = Flask(__name__)
CORS(app)

# =========================
# LOAD MODEL
# =========================
model = joblib.load('./model/best_model.pkl')

# =========================
# LOAD DATA (FOR ENCODING)
# =========================
df = pd.read_csv('./data/Delhi.csv')
df.columns = df.columns.str.strip()

df['Location'] = df['Location'].str.strip().str.lower()

# =========================
# LOCATION ENCODING
# =========================
location_mean = df.groupby('Location')['Price'].apply(
    lambda x: np.log1p(x).mean()
)

# =========================
# LOCATIONS API
# =========================
locations = sorted(df['Location'].unique())

@app.route('/locations', methods=['GET'])
def get_locations():
    return jsonify(locations)

# =========================
# PREDICT
# =========================
@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    # Inputs
    area = float(data.get('area', 1000))
    bedrooms = int(data.get('bedrooms', 2))
    resale = int(data.get('resale', 0))

    location = data.get('location', '').strip().lower()

    # Amenities
    gym = int(data.get('gym', 0))
    pool = int(data.get('pool', 0))
    lift = int(data.get('lift', 0))
    security = int(data.get('security', 0))
    power = int(data.get('powerbackup', 0))
    parking = int(data.get('parking', 0))

    # =========================
    # FEATURES
    # =========================
    amenities_score = gym + pool + lift + security + power + parking
    area_per_bedroom = area / (bedrooms + 1)

    location_encoded = location_mean.get(location, location_mean.mean())

    features = np.array([
        area,
        bedrooms,
        resale,
        amenities_score,
        area_per_bedroom,
        location_encoded
    ]).reshape(1, -1)

    # =========================
    # PREDICT
    # =========================
    pred_log = model.predict(features)[0]
    pred = np.expm1(pred_log)

    return jsonify({
        "predicted_price": round(float(pred), 2)
    })

if __name__ == "__main__":
    app.run(debug=True)