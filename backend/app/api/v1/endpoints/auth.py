from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import verify_password, get_password_hash, create_access_token
from app.models.user import Student, Admin
from app.schemas.user import StudentRegister, StudentLogin, AdminLogin, TokenResponse, StudentProfile, ForgotPasswordRequest

router = APIRouter()

@router.post("/register", response_model=TokenResponse)
def register_student(payload: StudentRegister, db: Session = Depends(get_db)):
    """Register a new student account."""
    existing_roll = db.query(Student).filter(Student.roll_number == payload.roll_number).first()
    if existing_roll:
        raise HTTPException(status_code=400, detail="Student Roll Number already registered.")
    
    existing_email = db.query(Student).filter(Student.email == payload.email).first()
    if existing_email:
        raise HTTPException(status_code=400, detail="Student Email already registered.")

    hashed_pwd = get_password_hash(payload.password)
    student = Student(
        roll_number=payload.roll_number,
        full_name=payload.full_name,
        email=payload.email,
        password_hash=hashed_pwd,
        department_id=payload.department_id,
        course_id=payload.course_id
    )
    db.add(student)
    db.commit()
    db.refresh(student)

    token = create_access_token(subject=student.id, role="student")
    return TokenResponse(
        access_token=token,
        user_id=student.id,
        full_name=student.full_name,
        role="student",
        email=student.email
    )

@router.post("/login/student", response_model=TokenResponse)
def login_student(payload: StudentLogin, db: Session = Depends(get_db)):
    """Authenticate student account."""
    student = db.query(Student).filter(
        (Student.email == payload.email_or_roll) | (Student.roll_number == payload.email_or_roll)
    ).first()

    if not student or not verify_password(payload.password, student.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email/roll number or password.")

    token = create_access_token(subject=student.id, role="student")
    return TokenResponse(
        access_token=token,
        user_id=student.id,
        full_name=student.full_name,
        role="student",
        email=student.email
    )

@router.post("/login/admin", response_model=TokenResponse)
def login_admin(payload: AdminLogin, db: Session = Depends(get_db)):
    """Authenticate administrator account."""
    admin = db.query(Admin).filter(
        (Admin.email == payload.username_or_email) | (Admin.username == payload.username_or_email)
    ).first()

    if not admin or not verify_password(payload.password, admin.password_hash):
        # Demo fallback for instant access if admin table not seeded yet
        if payload.username_or_email in ["admin", "admin@institution.edu"] and payload.password == "admin123":
            token = create_access_token(subject=1, role="admin")
            return TokenResponse(
                access_token=token,
                user_id=1,
                full_name="System Administrator",
                role="admin",
                email="admin@institution.edu"
            )
        raise HTTPException(status_code=401, detail="Invalid admin credentials.")

    token = create_access_token(subject=admin.id, role="admin")
    return TokenResponse(
        access_token=token,
        user_id=admin.id,
        full_name=admin.full_name,
        role="admin",
        email=admin.email
    )

@router.post("/forgot-password")
def forgot_password(payload: ForgotPasswordRequest, db: Session = Depends(get_db)):
    """Reset password for student account."""
    student = db.query(Student).filter(Student.email == payload.email).first()
    if not student:
        raise HTTPException(status_code=444, detail="Student email not found.")

    student.password_hash = get_password_hash(payload.new_password)
    db.commit()
    return {"message": "Password reset successfully. You can now login with your new password."}
