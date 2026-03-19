# 🏠 AI House Price Predictor with Interactive Map

A full-stack Machine Learning project that predicts house prices based on user inputs like area, bedrooms, location, and amenities — with an interactive map visualization.

---

## 🚀 Features

* 📊 Accurate price prediction using Machine Learning (XGBoost)
* 📍 Location-based prediction with map visualization (Leaflet + OpenStreetMap)
* 🧠 Smart feature engineering (Amenities score, Area per bedroom, Location encoding)
* 🎯 Price range + category (Budget / Mid-range / Premium)
* 🖥️ Responsive UI (Desktop + Mobile)
* ⚡ Real-time prediction via Flask API

---

## 🧠 Tech Stack

### 🔹 Machine Learning

* Python
* Pandas, NumPy
* XGBoost
* Scikit-learn

### 🔹 Backend

* Flask
* Flask-CORS
* Joblib

### 🔹 Frontend

* HTML, CSS, JavaScript
* Leaflet.js (Interactive Map)
* OpenStreetMap (Geo API)

---

## 📂 Project Structure

```
project/
│
├── model/
│   └── best_model.pkl
|   └── train_model.py
│
├── data/
│   └── Delhi.csv
│ 
├── backend/
|   └── app.py
|   └── requirements.txt
│
├── frontend/
|   └── index.html
|   └── style.css
|   └── script.js
│
├── LICENSE.txt
|
└── README.md
```

---

## ⚙️ How to Run

### 1️⃣ Clone the repository

```bash
git clone https://github.com/codebyalfred-dot/house-price-predictor-delhi.git
cd house-price-predictor-delhi
```

---

### 2️⃣ Create virtual environment

```bash
python -m venv myven
source myven/bin/activate   # Linux/Mac
myven\Scripts\activate      # Windows
```

---

### 3️⃣ Install dependencies

```bash
pip install -r requirements.txt
```

---

### 4️⃣ Train the model

```bash
python train_model.py
```

---

### 5️⃣ Run backend

```bash
python app.py
```

---

### 6️⃣ Open frontend

Open `index.html` in your browser

---

## 📊 Model Details

* Algorithm: **XGBoost Regressor**

* Features:

  * Area
  * Bedrooms
  * Resale
  * Amenities Score
  * Area per Bedroom
  * Location Encoding (log-based)

* Performance:

  * R² Score: ~0.64
  * RMSE: ~0.58

---

## 🌍 Map Integration

* Uses **OpenStreetMap + Leaflet.js**
* Converts user location → coordinates using Nominatim API
* Displays marker dynamically

---

## 🎯 Future Improvements

* 📈 Add price trend charts
* 🏙️ Show nearby facilities (schools, metro)
* 🔍 Searchable location input
* 🌐 Deploy online (Render / Vercel)

---

## 👨‍💻 Author

**Alfred Griffin**
Computer Engineering Student
Kerala, India 🇮🇳

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
