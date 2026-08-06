from sqlalchemy import Column, Integer, String, Text, DECIMAL, ForeignKey, DateTime, func
from sqlalchemy.orm import relationship
from app.core.database import Base

class Department(Base):
    __tablename__ = "departments"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(20), unique=True, nullable=False)
    name = Column(String(150), nullable=False)
    head_of_department = Column(String(100))
    contact_email = Column(String(100))
    contact_phone = Column(String(20))
    building_location = Column(String(100))
    created_at = Column(DateTime, server_default=func.now())

    courses = relationship("Course", back_populates="department")
    faculty_members = relationship("Faculty", back_populates="department")
    students = relationship("Student", back_populates="department")

class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)
    department_id = Column(Integer, ForeignKey("departments.id", ondelete="CASCADE"), nullable=False)
    course_code = Column(String(20), unique=True, nullable=False)
    title = Column(String(150), nullable=False)
    degree_level = Column(String(50), default="Undergraduate")
    duration_years = Column(Integer, default=4)
    total_semesters = Column(Integer, default=8)
    annual_fee = Column(DECIMAL(10, 2), nullable=False)
    created_at = Column(DateTime, server_default=func.now())

    department = relationship("Department", back_populates="courses")
    students = relationship("Student", back_populates="course")

class Faculty(Base):
    __tablename__ = "faculty"

    id = Column(Integer, primary_key=True, index=True)
    department_id = Column(Integer, ForeignKey("departments.id", ondelete="CASCADE"), nullable=False)
    full_name = Column(String(100), nullable=False)
    designation = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    phone = Column(String(20))
    office_hours = Column(String(100))
    cabin_number = Column(String(50))
    created_at = Column(DateTime, server_default=func.now())

    department = relationship("Department", back_populates="faculty_members")
