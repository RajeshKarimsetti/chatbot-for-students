# Installation & Setup Guide

## System Prerequisites
- **Node.js**: v18.0.0 or higher
- **Python**: v3.10 or higher
- **MySQL Database**: v8.0 or higher (or SQLite fallback)
- **Git**: Installed

---

## 1. Backend Setup (FastAPI & RAG Engine)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

# Install backend dependencies
pip install -r requirements.txt

# Run backend development server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

The API documentation will be automatically accessible at `http://localhost:8000/docs`.

---

## 2. Frontend Setup (React & Tailwind CSS)

```bash
# Navigate to workspace root
cd chatbotforstudent

# Install node dependencies
npm install

# Run Vite dev server
npm run dev
```

The web client will launch at `http://localhost:5173`.

---

## 3. Database Initializer (MySQL)

```bash
# Log into MySQL server
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed_data.sql
```
