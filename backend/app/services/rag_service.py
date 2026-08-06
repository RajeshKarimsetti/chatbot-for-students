import os
import re
import logging
import numpy as np
from typing import List, Dict, Any, Tuple
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.faq import FAQ
from app.models.notice import Notice
from app.models.institution import Department, Course, Faculty
from app.services.document_processor import DocumentProcessor

logger = logging.getLogger(__name__)

class RAGService:
    """Retrieval-Augmented Generation (RAG) pipeline for Student Query Resolution."""

    def __init__(self):
        self.embedding_model = None
        self.vector_store = [] # InMemory vector documents list [ {text, metadata, embedding} ]
        self.faiss_index = None
        self._initialize_embeddings()

    def _initialize_embeddings(self):
        """Initialize sentence transformers model or fallback embedder."""
        try:
            from sentence_transformers import SentenceTransformer
            logger.info("Loading SentenceTransformer model 'all-MiniLM-L6-v2'...")
            self.embedding_model = SentenceTransformer(settings.EMBEDDING_MODEL)
            logger.info("SentenceTransformer embeddings initialized successfully.")
        except Exception as e:
            logger.warning(f"Could not load SentenceTransformer ({e}). Using TF-IDF/Keyword vectorizer fallback.")
            self.embedding_model = None

    def get_embedding(self, text: str) -> np.ndarray:
        """Generate normalized vector embedding for query or doc chunk."""
        if self.embedding_model:
            vec = self.embedding_model.encode(text, convert_to_numpy=True)
            norm = np.linalg.norm(vec)
            return vec / (norm + 1e-10)
        else:
            # Fallback pseudo-vector based on char frequency hash
            vec = np.zeros(384)
            for i, char in enumerate(text[:100]):
                vec[i % 384] += ord(char)
            norm = np.linalg.norm(vec)
            return vec / (norm + 1e-10)

    def add_documents_to_index(self, docs_with_metadata: List[Dict[str, Any]]):
        """Add text chunks with metadata to the active vector index."""
        for doc in docs_with_metadata:
            text = doc.get("text", "")
            embedding = self.get_embedding(text)
            self.vector_store.append({
                "text": text,
                "metadata": doc.get("metadata", {}),
                "embedding": embedding
            })
        logger.info(f"Vector store indexed {len(docs_with_metadata)} new document chunks.")

    def query(self, user_query: str, db_session: Session) -> Dict[str, Any]:
        """
        Execute hybrid search across:
        1. Relational FAQs (high precision match)
        2. Department / Course / Notice database records
        3. FAISS / SentenceTransformer Document Chunks
        """
        query_lower = user_query.strip().lower()

        # Step A: Intent & Category Identification
        intent_category = self._detect_intent(query_lower)

        # Step B: Direct DB Match from Published FAQs
        faq_result = self._search_faqs(user_query, db_session)
        if faq_result:
            return {
                "answer": faq_result["answer"],
                "intent_category": faq_result.get("category", intent_category),
                "confidence_score": 0.96,
                "retrieval_source": "Verified Institutional FAQ",
                "suggested_followups": self._get_followups(intent_category),
                "sources": [{
                    "document_title": f"FAQ: {faq_result['question']}",
                    "category": faq_result.get("category", "FAQ"),
                    "snippet": faq_result["answer"][:150] + "..."
                }]
            }

        # Step C: Entity Search (Departments, Courses, Faculty, Notices)
        entity_result = self._search_entities(query_lower, db_session)
        if entity_result:
            return {
                "answer": entity_result["answer"],
                "intent_category": intent_category,
                "confidence_score": 0.90,
                "retrieval_source": "Institutional Records Database",
                "suggested_followups": self._get_followups(intent_category),
                "sources": entity_result.get("sources", [])
            }

        # Step D: Vector Similarity Search on Uploaded Documents
        vector_matches = self._search_vectorstore(user_query, top_k=3)
        if vector_matches and vector_matches[0]["score"] > 0.45:
            top_match = vector_matches[0]
            constructed_answer = f"Based on the official institutional documents:\n\n{top_match['text']}\n\nFor further details, please review the uploaded handbook document '{top_match['metadata'].get('title', 'Campus Policy')}'."
            return {
                "answer": constructed_answer,
                "intent_category": intent_category,
                "confidence_score": float(round(top_match["score"], 3)),
                "retrieval_source": f"Vector RAG Index ({top_match['metadata'].get('title', 'Campus Docs')})",
                "suggested_followups": self._get_followups(intent_category),
                "sources": [{
                    "document_title": top_match['metadata'].get('title', 'Document'),
                    "category": top_match['metadata'].get('category', 'RAG Doc'),
                    "snippet": top_match['text'][:180] + "..."
                } for top_match in vector_matches]
            }

        # Step E: Polite Fallback Response when Information is Unavailable
        return {
            "answer": "I apologize, but I could not find a verified answer to your specific query in the current institutional database or document repository.\n\nTo get authoritative assistance regarding your question, please contact the relevant department:\n\n• **Academic / Exam Desk**: academic@institution.edu | Office: Main Block, Room 102\n• **Admissions & Fee Counter**: admissions@institution.edu | Phone: +91-9876543210\n• **Student Affairs & Hostel**: hostel@institution.edu | Hostel Office Block A",
            "intent_category": intent_category,
            "confidence_score": 0.25,
            "retrieval_source": "Polite Fallback Handler",
            "suggested_followups": ["Who is the HOD of Computer Science?", "What is the fee structure for B.Tech?", "When are end semester exams scheduled?"],
            "sources": []
        }

    def _detect_intent(self, query: str) -> str:
        """Classify query intent based on educational keywords."""
        if any(w in query for w in ["fee", "tuition", "cost", "installment", "payment", "bank"]):
            return "Fees & Payments"
        elif any(w in query for w in ["exam", "mid-term", "date sheet", "schedule", "result", "grade", "marks"]):
            return "Examinations"
        elif any(w in query for w in ["admission", "eligibility", "apply", "criteria", "entrance", "cut off"]):
            return "Admissions"
        elif any(w in query for w in ["attendance", "percentage", "condonation", "absent", "leave"]):
            return "Attendance"
        elif any(w in query for w in ["hostel", "mess", "room", "curfew", "warden"]):
            return "Hostel & Housing"
        elif any(w in query for w in ["placement", "package", "company", "recruit", "job", "internship"]):
            return "Placements"
        elif any(w in query for w in ["scholarship", "stipend", "grant", "financial aid", "waiver"]):
            return "Scholarships"
        elif any(w in query for w in ["faculty", "professor", "teacher", "hod", "cabin", "office hour"]):
            return "Faculty"
        elif any(w in query for w in ["library", "book", "issue", "timing", "borrow"]):
            return "Library"
        elif any(w in query for w in ["bus", "transport", "route", "vehicle"]):
            return "Transport"
        return "General Academic"

    def _search_faqs(self, query: str, db_session: Session) -> Dict[str, Any]:
        """Search published FAQs table using keyword score matching."""
        try:
            faqs = db_session.query(FAQ).filter(FAQ.is_published == True).all()
            query_words = set(re.findall(r'\w+', query.lower()))
            
            best_faq = None
            best_score = 0

            for faq in faqs:
                faq_words = set(re.findall(r'\w+', (faq.question + " " + (faq.tags or "")).lower()))
                overlap = len(query_words.intersection(faq_words))
                if overlap > best_score:
                    best_score = overlap
                    best_faq = faq

            # Require at least 2 matching key words for confident FAQ hit
            if best_faq and best_score >= 2:
                return {
                    "question": best_faq.question,
                    "answer": best_faq.answer,
                    "category": best_faq.category
                }
        except Exception as e:
            logger.error(f"Error querying FAQ DB: {e}")
        return None

    def _search_entities(self, query: str, db: Session) -> Dict[str, Any]:
        """Search Department, Faculty, and Notices tables."""
        try:
            # Check Faculty match
            if "faculty" in query or "professor" in query or "hod" in query or "teacher" in query:
                faculty_list = db.query(Faculty).all()
                for fac in faculty_list:
                    if fac.full_name.lower() in query or (fac.designation and fac.designation.lower() in query):
                        answer = f"**Faculty Details for {fac.full_name}**:\n\n• **Designation**: {fac.designation}\n• **Email**: {fac.email}\n• **Phone**: {fac.phone or 'N/A'}\n• **Cabin**: {fac.cabin_number or 'N/A'}\n• **Office Hours**: {fac.office_hours or 'By appointment'}"
                        return {"answer": answer, "sources": [{"document_title": f"Faculty Directory: {fac.full_name}", "category": "Faculty", "snippet": answer[:150]}]}

            # Check Notices match
            if "notice" in query or "announcement" in query or "circular" in query:
                notices = db.query(Notice).filter(Notice.is_active == True).order_by(Notice.created_at.desc()).limit(3).all()
                if notices:
                    notice_text = "\n\n".join([f"📌 **{n.title}** ({n.category})\n{n.content}" for n in notices])
                    answer = f"Here are the latest active campus notices:\n\n{notice_text}"
                    return {"answer": answer, "sources": [{"document_title": "Latest Campus Notices", "category": "Notices", "snippet": notice_text[:150]}]}

            # Check Departments match
            if "department" in query or "building" in query or "head" in query:
                depts = db.query(Department).all()
                for d in depts:
                    if d.code.lower() in query or d.name.lower() in query:
                        answer = f"**Department of {d.name} ({d.code})**:\n\n• **HOD**: {d.head_of_department}\n• **Contact Email**: {d.contact_email}\n• **Phone**: {d.contact_phone}\n• **Location**: {d.building_location}"
                        return {"answer": answer, "sources": [{"document_title": f"Department: {d.name}", "category": "Departments", "snippet": answer[:150]}]}

        except Exception as e:
            logger.error(f"Error searching entities: {e}")
        return None

    def _search_vectorstore(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        """Vector similarity search on indexed document chunks."""
        if not self.vector_store:
            return []

        query_vec = self.get_embedding(query)
        scored_docs = []

        for doc in self.vector_store:
            doc_vec = doc["embedding"]
            score = np.dot(query_vec, doc_vec) # Cosine similarity of normalized vectors
            scored_docs.append({
                "text": doc["text"],
                "metadata": doc["metadata"],
                "score": float(score)
            })

        scored_docs.sort(key=lambda x: x["score"], reverse=True)
        return scored_docs[:top_k]

    def _get_followups(self, category: str) -> List[str]:
        """Generate contextual followup question recommendations."""
        followup_map = {
            "Admissions": ["What are the document requirements for admission?", "How do I apply for a tuition fee waiver?", "What is the admission application fee?"],
            "Fees & Payments": ["Can I pay tuition fees in installments?", "What is the penalty for late fee payment?", "Are there hostel fee details available?"],
            "Examinations": ["What is the minimum attendance to write exams?", "How do I request re-evaluation of exam papers?", "When will semester results be announced?"],
            "Hostel & Housing": ["What are the hostel entry curfew timings?", "What mess food options are served?", "How do I apply for hostel room allocation?"],
            "Placements": ["Which companies visit for campus placements?", "What was the highest package last year?", "Is placement training provided?"],
            "Scholarships": ["Am I eligible for the Merit Scholarship?", "What is the deadline for scholarship application?", "What documents are required for financial aid?"],
            "Attendance": ["How can I apply for medical leave condonation?", "Where do I check my daily attendance percentage?", "What happens if my attendance drops below 75%?"]
        }
        return followup_map.get(category, [
            "What is the contact email for the Academic Dean?",
            "Where can I find the academic calendar?",
            "How do I access the campus library online?"
        ])

# Singleton instance of RAG service
rag_service = RAGService()
