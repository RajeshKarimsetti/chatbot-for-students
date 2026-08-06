from sqlalchemy import Column, Integer, String, Text, Boolean, ForeignKey, DateTime, func
from app.core.database import Base

class Notice(Base):
    __tablename__ = "notices"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    category = Column(String(50), nullable=False)
    content = Column(Text, nullable=False)
    target_audience = Column(String(20), default="All")
    priority = Column(String(20), default="Medium") # Low, Medium, High, Urgent
    is_active = Column(Boolean, default=True)
    created_by = Column(Integer, ForeignKey("admins.id", ondelete="SET NULL"), nullable=True)
    created_at = Column(DateTime, server_default=func.now())
