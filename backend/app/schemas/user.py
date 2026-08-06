from typing import Optional
from pydantic import BaseModel, EmailStr

class StudentRegister(BaseModel):
    roll_number: str
    full_name: str
    email: EmailStr
    password: str
    department_id: Optional[int] = 1
    course_id: Optional[int] = 1

class StudentLogin(BaseModel):
    email_or_roll: str
    password: str

class AdminLogin(BaseModel):
    username_or_email: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: int
    full_name: str
    role: str
    email: str

class StudentProfile(BaseModel):
    id: int
    roll_number: str
    full_name: str
    email: str
    department_name: Optional[str] = "Computer Science"
    course_title: Optional[str] = "B.Tech CSE"
    current_semester: int
    attendance_percentage: float
    is_active: bool

    class Config:
        from_attributes = True

class ForgotPasswordRequest(BaseModel):
    email: EmailStr
    new_password: str
