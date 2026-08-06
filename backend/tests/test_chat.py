import pytest
from app.services.rag_service import rag_service

def test_intent_detection():
    assert rag_service._detect_intent("What is the tuition fee for B.Tech?") == "Fees & Payments"
    assert rag_service._detect_intent("When are mid term exams starting?") == "Examinations"
    assert rag_service._detect_intent("How do I apply for hostel room?") == "Hostel & Housing"
    assert rag_service._detect_intent("Which companies visit for placement?") == "Placements"

def test_embedding_generation():
    text = "Computer Science department student portal"
    vec = rag_service.get_embedding(text)
    assert vec is not None
    assert len(vec) > 0
