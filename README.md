# AI-Powered Student Query Chatbot for Educational Institutions

A production-ready full-stack AI system built for universities and colleges to answer natural language queries regarding admissions, academics, examinations, fees, scholarships, hostel, library, transport, placements, and campus circulars using **Retrieval-Augmented Generation (RAG)**.

---

## 🌟 Key Features

### Student Module
- **Natural Language Chatbot**: Powered by LangChain, FAISS Vector Indexing, and HuggingFace Sentence Transformers (`all-MiniLM-L6-v2`).
- **Voice Assistant Integration**: Hands-free speech-to-text input via Web Speech API.
- **Document Attachment**: Query direct context from uploaded handbook files.
- **Polite Fallback Mechanism**: Automatically routes unverified questions to relevant department heads with office hours and contact emails.
- **Dark Mode & Multi-Language Support**: Seamless theme switching with English, Hindi, and Spanish localized prompts.

### Admin Suite
- **Interactive KPI Dashboard**: Real-time counters for students, queries, indexed documents, and published FAQs.
- **Document Ingestion Engine**: Drag-and-drop PDF, DOCX, and CSV uploader with automated text chunking and vector indexing.
- **FAQ Manager**: Direct QA pair CRUD interface for instant high-precision responses.
- **Student Management**: Enrolled student roster with subject-wise attendance percentages.
- **Analytics & Audit Logs**: Telemetry graphs tracking query categories and accuracy scores.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React.js, Tailwind CSS v4, Lucide Icons, Axios, React Router DOM |
| **Backend** | Python FastAPI, Uvicorn, Pydantic, SQLAlchemy |
| **AI / RAG** | LangChain, FAISS Vector Store, Sentence Transformers (`all-MiniLM-L6-v2`), PyPDF, Python-Docx |
| **Database** | MySQL 8.0 (Native PyMySQL engine with automatic SQLite fallback) |
| **Security** | JWT Authentication, Bcrypt Password Hashing, Role-Based Access (Student / Admin) |
| **DevOps** | Docker, Docker Compose |

---

## 📁 Repository Folder Structure

```text
chatbotforstudent/
├── backend/
│   ├── app/
│   │   ├── api/v1/endpoints/ (auth.py, chat.py, documents.py, faqs.py, notices.py, admin.py)
│   │   ├── core/ (config.py, security.py, database.py)
│   │   ├── models/ (user.py, faq.py, document.py, chat.py, institution.py, notice.py)
│   │   ├── schemas/ (user.py, chat.py, document.py, faq.py, notice.py)
│   │   ├── services/ (rag_service.py, document_processor.py, speech_service.py, analytics_service.py)
│   │   └── main.py
│   ├── tests/ (test_auth.py, test_chat.py)
│   └── requirements.txt
├── database/
│   ├── schema.sql
│   └── seed_data.sql
├── src/
│   ├── components/ (common/, chat/)
│   ├── context/ (AuthContext.jsx, ThemeContext.jsx)
│   ├── pages/ (Home, Login, Register, ForgotPassword, Chatbot, Profile, AdminDashboard, etc.)
│   ├── services/ (api.js)
│   ├── App.jsx
│   └── index.css
├── docs/ (INSTALLATION.md, DEPLOYMENT.md, API_DOCS.md, DATABASE.md, USER_MANUAL.md, ADMIN_MANUAL.md)
├── docker-compose.yml
├── Dockerfile
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Start Backend API
```bash
cd backend
python -m venv venv
# Activate virtual environment
venv\Scripts\activate # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 2. Start React Web Client
```bash
npm install
npm run dev
```

Visit **http://localhost:5173** to launch EduBot AI!

---

## 🔑 Demo Credentials

- **Student Login**: `student@institution.edu` / `student123`
- **Admin Portal**: `admin` / `admin123`

---

## 📜 License & Documentation
For detailed guides, refer to the [docs/](file:///c:/Users/subra/OneDrive/Desktop/rajesh/project/chatbotforstudent/docs/) folder.
