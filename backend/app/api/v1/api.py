from fastapi import APIRouter
from app.api.v1.endpoints import auth, chat, documents, faqs, notices, admin

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(chat.router, prefix="/chat", tags=["Chatbot"])
api_router.include_router(documents.router, prefix="/documents", tags=["Documents"])
api_router.include_router(faqs.router, prefix="/faqs", tags=["FAQs"])
api_router.include_router(notices.router, prefix="/notices", tags=["Notices"])
api_router.include_router(admin.router, prefix="/admin", tags=["Admin Portal"])
