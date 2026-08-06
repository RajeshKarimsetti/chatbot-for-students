from app.models.institution import Department, Course, Faculty
from app.models.user import Student, Admin
from app.models.faq import FAQ
from app.models.document import UploadedDocument
from app.models.chat import ChatHistory, AuditLog
from app.models.notice import Notice

__all__ = [
    "Department",
    "Course",
    "Faculty",
    "Student",
    "Admin",
    "FAQ",
    "UploadedDocument",
    "ChatHistory",
    "AuditLog",
    "Notice"
]
