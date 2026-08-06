from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.faq import FAQ
from app.schemas.faq import FAQCreate, FAQUpdate, FAQResponse

router = APIRouter()

@router.get("/", response_model=List[FAQResponse])
def get_faqs(category: Optional[str] = Query(None), db: Session = Depends(get_db)):
    """Retrieve list of institutional FAQs with category filter."""
    query = db.query(FAQ)
    if category and category != "All":
        query = query.filter(FAQ.category == category)
    return query.order_by(FAQ.created_at.desc()).all()

@router.post("/", response_model=FAQResponse)
def create_faq(payload: FAQCreate, db: Session = Depends(get_db)):
    """Create a new official FAQ entry."""
    faq = FAQ(
        category=payload.category,
        question=payload.question,
        answer=payload.answer,
        tags=payload.tags,
        is_published=payload.is_published
    )
    db.add(faq)
    db.commit()
    db.refresh(faq)
    return faq

@router.put("/{faq_id}", response_model=FAQResponse)
def update_faq(faq_id: int, payload: FAQUpdate, db: Session = Depends(get_db)):
    """Update an existing FAQ entry."""
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found.")

    if payload.category is not None:
        faq.category = payload.category
    if payload.question is not None:
        faq.question = payload.question
    if payload.answer is not None:
        faq.answer = payload.answer
    if payload.tags is not None:
        faq.tags = payload.tags
    if payload.is_published is not None:
        faq.is_published = payload.is_published

    db.commit()
    db.refresh(faq)
    return faq

@router.delete("/{faq_id}")
def delete_faq(faq_id: int, db: Session = Depends(get_db)):
    """Delete an FAQ entry."""
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found.")

    db.delete(faq)
    db.commit()
    return {"message": "FAQ deleted successfully."}
