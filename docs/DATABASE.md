# Relational Database Schema Documentation

## Database Name
`student_chatbot_db`

## Entity Tables Overview

1. `departments`: Institutional departments (CSE, ECE, MECH, CIVIL, MBA).
2. `courses`: Degree programs, fee structures, and semester counts.
3. `faculty`: Professors, designations, cabin numbers, and office hours.
4. `students`: Enrolled student profiles, roll numbers, attendance records, hashed passwords.
5. `admins`: System administrators and permission roles.
6. `faqs`: Pre-indexed Question-Answer pairs for high-precision instant answers.
7. `uploaded_documents`: Metadata catalog for PDF/DOCX/CSV handbooks ingested into FAISS.
8. `notices`: Campus circulars, exam datesheets, and urgent event notices.
9. `chat_history`: Historical student queries, bot responses, intent classifications, and feedback.
10. `audit_logs`: Security and administrative audit trail.
