from sqlalchemy import Column, Integer, String, Boolean, DECIMAL, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
from app.core.database import Base

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    roll_number = Column(String(30), unique=True, nullable=False, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    department_id = Column(Integer, ForeignKey("departments.id", ondelete="SET NULL"), nullable=True)
    course_id = Column(Integer, ForeignKey("courses.id", ondelete="SET NULL"), nullable=True)
    current_semester = Column(Integer, default=1)
    academic_year = Column(String(20), default="2025-2026")
    attendance_percentage = Column(DECIMAL(5, 2), default=85.00)
    phone = Column(String(20))
    is_active = Column(Boolean, default=True)
    profile_avatar = Column(String(255), default="default_avatar.png")
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    department = relationship("Department", back_populates="students")
    course = relationship("Course", back_populates="students")
    chat_logs = relationship("ChatHistory", back_populates="student")

class Admin(Base):
    __tablename__ = "admins"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, nullable=False, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(50), default="Super Admin")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, server_default=func.now())
