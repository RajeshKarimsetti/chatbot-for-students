from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.notice import Notice
from app.schemas.notice import NoticeCreate, NoticeResponse

router = APIRouter()

@router.get("/", response_model=List[NoticeResponse])
def get_notices(db: Session = Depends(get_db)):
    """Retrieve active campus notices and announcements."""
    return db.query(Notice).filter(Notice.is_active == True).order_by(Notice.created_at.desc()).all()

@router.post("/", response_model=NoticeResponse)
def create_notice(payload: NoticeCreate, db: Session = Depends(get_db)):
    """Publish a new campus notice or urgent announcement."""
    notice = Notice(
        title=payload.title,
        category=payload.category,
        content=payload.content,
        target_audience=payload.target_audience,
        priority=payload.priority,
        is_active=payload.is_active
    )
    db.add(notice)
    db.commit()
    db.refresh(notice)
    return notice

@router.delete("/{notice_id}")
def delete_notice(notice_id: int, db: Session = Depends(get_db)):
    """Delete a notice posting."""
    notice = db.query(Notice).filter(Notice.id == notice_id).first()
    if not notice:
        raise HTTPException(status_code=404, detail="Notice not found.")

    db.delete(notice)
    db.commit()
    return {"message": "Notice deleted successfully."}
