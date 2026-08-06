# REST API Reference Documentation

## Base URL
`http://localhost:8000/api/v1`

---

## 1. Authentication Endpoints

### Student Registration
- **POST** `/auth/register`
- **Request Body**:
  ```json
  {
    "roll_number": "2026CSE001",
    "full_name": "Rahul Verma",
    "email": "student@institution.edu",
    "password": "student123",
    "department_id": 1,
    "course_id": 1
  }
  ```
- **Response**: JWT Token & User metadata.

### Student Login
- **POST** `/auth/login/student`
- **Request Body**:
  ```json
  {
    "email_or_roll": "student@institution.edu",
    "password": "student123"
  }
  ```

---

## 2. Chat & RAG Endpoints

### Query Chatbot
- **POST** `/chat/query`
- **Request Body**:
  ```json
  {
    "query": "What is the fee structure for B.Tech CSE?",
    "session_id": "session_student_1",
    "language": "en"
  }
  ```
- **Response**:
  ```json
  {
    "query": "What is the fee structure for B.Tech CSE?",
    "answer": "The annual tuition fee for B.Tech Computer Science is INR 1,25,000...",
    "intent_category": "Fees & Payments",
    "confidence_score": 0.96,
    "retrieval_source": "Verified Institutional FAQ",
    "suggested_followups": ["Can I pay fees in installments?"],
    "sources": []
  }
  ```

---

## 3. Document Ingestion Endpoints

### Upload Document Handbook
- **POST** `/documents/upload`
- **Form Data**: `file` (PDF/DOCX/CSV), `title`, `category`
- **Action**: Extracts text, splits into chunks, and vectorizes into FAISS index.
