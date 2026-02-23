# Navi Mumbai House Price Prediction

A premium machine learning web application to predict residential real estate prices in Navi Mumbai.

## 🚀 Tech Stack

- **Backend**: FastAPI (Python), Scikit-learn (Random Forest Regressor)
- **Frontend**: Next.js 15, Tailwind CSS, Framer Motion, Lucide Icons
- **Deployment**: Render (Backend), Vercel (Frontend)

## 📁 Project Structure

- `/backend`: Python API, ML model, and requirements.
- `/frontend`: Next.js web application.
- `train_model.py`: Script to train the ML model from cleaned data.
- `clean_data.py`: Data cleaning script for raw scraped data.

## 🛠️ Local Development

### Backend
1. `cd backend`
2. `pip install -r requirements.txt`
3. `uvicorn main:app --reload`

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 🌍 Deployment Guide

### Backend (Render)
1. Create a new **Web Service** on Render.
2. Connect your repository.
3. Set **Root Directory** to `backend`.
4. **Build Command**: `pip install -r requirements.txt`
5. **Start Command**: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app`

### Frontend (Vercel)
1. Create a new project on Vercel.
2. Select the `frontend` directory as the project root.
3. Add environment variable `NEXT_PUBLIC_API_URL` pointing to your Render backend URL.
4. Deploy.

## 🧠 Machine Learning Details

- **Model**: Random Forest Regressor
- **Features**: Location (one-hot encoded), Area, BHK, Bathrooms.
- **Data Source**: Scraped Navi Mumbai real estate data (10,000+ records).
- **Metric**: R² Score ~0.85

---
Built with ❤️ for Navi Mumbai home buyers.
