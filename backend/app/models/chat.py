from sqlalchemy import Column, Integer, String, Text, DECIMAL, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
from app.core.database import Base

class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String(100), nullable=False, index=True)
    student_id = Column(Integer, ForeignKey("students.id", ondelete="CASCADE"), nullable=True)
    user_query = Column(Text, nullable=False)
    bot_response = Column(Text, nullable=False)
    intent_category = Column(String(50), default="General")
    retrieval_source = Column(String(100), default="FAISS RAG")
    confidence_score = Column(DECIMAL(4, 3), default=0.850)
    feedback_rating = Column(Integer, default=0) # 0 = unrated, 1 = thumbs down, 5 = thumbs up
    created_at = Column(DateTime, server_default=func.now())

    student = relationship("Student", back_populates="chat_logs")

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_type = Column(String(20), nullable=False) # Student, Admin, System
    user_id = Column(Integer, nullable=True)
    action = Column(String(100), nullable=False)
    details = Column(Text, nullable=True)
    ip_address = Column(String(50), nullable=True)
    created_at = Column(DateTime, server_default=func.now())
