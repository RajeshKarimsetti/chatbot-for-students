from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.chat import ChatQueryRequest, ChatQueryResponse, VoiceQueryRequest, ChatFeedbackRequest
from app.services.rag_service import rag_service
from app.services.speech_service import SpeechService
from app.models.chat import ChatHistory

router = APIRouter()

@router.post("/query", response_model=ChatQueryResponse)
def query_chatbot(payload: ChatQueryRequest, db: Session = Depends(get_db)):
    """Process natural language query through RAG pipeline."""
    if not payload.query or len(payload.query.strip()) == 0:
        raise HTTPException(status_code=400, detail="Query text cannot be empty.")

    rag_result = rag_service.query(payload.query, db)

    # Persist in chat history database table
    chat_record = ChatHistory(
        session_id=payload.session_id or "default_session",
        user_query=payload.query,
        bot_response=rag_result["answer"],
        intent_category=rag_result.get("intent_category", "General"),
        retrieval_source=rag_result.get("retrieval_source", "FAISS RAG"),
        confidence_score=rag_result.get("confidence_score", 0.85)
    )
    try:
        db.add(chat_record)
        db.commit()
    except Exception:
        db.rollback()

    return ChatQueryResponse(
        query=payload.query,
        answer=rag_result["answer"],
        intent_category=rag_result.get("intent_category", "General"),
        confidence_score=rag_result.get("confidence_score", 0.85),
        retrieval_source=rag_result.get("retrieval_source", "FAISS RAG"),
        suggested_followups=rag_result.get("suggested_followups", []),
        sources=rag_result.get("sources", []),
        session_id=payload.session_id or "default_session"
    )

@router.post("/voice", response_model=ChatQueryResponse)
def voice_query(payload: VoiceQueryRequest, db: Session = Depends(get_db)):
    """Process voice transcription as natural language query."""
    clean_text = SpeechService.process_transcript(payload.transcript)
    if not clean_text:
        raise HTTPException(status_code=400, detail="Voice transcript empty or unclear.")

    chat_req = ChatQueryRequest(query=clean_text, session_id=payload.session_id)
    return query_chatbot(chat_req, db)

@router.get("/history/{session_id}")
def get_chat_history(session_id: str, db: Session = Depends(get_db)):
    """Retrieve chat conversation logs for a session."""
    logs = db.query(ChatHistory).filter(ChatHistory.session_id == session_id).order_by(ChatHistory.created_at.asc()).all()
    return logs

@router.post("/feedback")
def submit_chat_feedback(payload: ChatFeedbackRequest, db: Session = Depends(get_db)):
    """Record student feedback rating for a bot response."""
    chat = db.query(ChatHistory).filter(ChatHistory.id == payload.chat_id).first()
    if chat:
        chat.feedback_rating = payload.rating
        db.commit()
        return {"status": "success", "message": "Feedback recorded."}
    return {"status": "error", "message": "Chat ID not found."}
