from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import Student
from app.models.chat import ChatHistory, AuditLog
from app.services.analytics_service import AnalyticsService

router = APIRouter()

@router.get("/stats")
def get_admin_stats(db: Session = Depends(get_db)):
    """Retrieve overall system stats for Admin Dashboard counters."""
    return AnalyticsService.get_dashboard_stats(db)

@router.get("/students")
def get_students_list(db: Session = Depends(get_db)):
    """Get list of registered students."""
    students = db.query(Student).all()
    result = []
    for s in students:
        result.append({
            "id": s.id,
            "roll_number": s.roll_number,
            "full_name": s.full_name,
            "email": s.email,
            "department": s.department.name if s.department else "Computer Science",
            "course": s.course.title if s.course else "B.Tech CSE",
            "current_semester": s.current_semester,
            "attendance_percentage": float(s.attendance_percentage or 85.0),
            "is_active": s.is_active
        })
    return result

@router.get("/chat-logs")
def get_chat_logs(db: Session = Depends(get_db)):
    """View historical chatbot query logs for audit and analytics."""
    logs = db.query(ChatHistory).order_by(ChatHistory.created_at.desc()).limit(100).all()
    return logs
