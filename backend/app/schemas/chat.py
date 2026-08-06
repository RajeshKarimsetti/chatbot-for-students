from typing import Optional, List
from pydantic import BaseModel
from datetime import datetime

class ChatQueryRequest(BaseModel):
    query: str
    session_id: Optional[str] = "session_default"
    language: Optional[str] = "en" # en, hi, es, fr, etc.

class ChatSource(BaseModel):
    document_title: str
    category: str
    snippet: str

class ChatQueryResponse(BaseModel):
    query: str
    answer: str
    intent_category: str
    confidence_score: float
    retrieval_source: str
    suggested_followups: List[str] = []
    sources: List[ChatSource] = []
    session_id: str

class ChatFeedbackRequest(BaseModel):
    chat_id: int
    rating: int # 1 or 5

class VoiceQueryRequest(BaseModel):
    audio_base64: Optional[str] = None
    transcript: str
    session_id: Optional[str] = "session_default"
