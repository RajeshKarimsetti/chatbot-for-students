import os
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base, SessionLocal
from app.api.v1.api import api_router
from app.services.rag_service import rag_service

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Production-Ready AI-Powered Student Query Chatbot API built with FastAPI, LangChain, FAISS, and MySQL.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create Database tables automatically on startup
try:
    logger.info("Initializing database tables...")
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables initialized successfully.")
except Exception as e:
    logger.error(f"Error creating database tables: {e}")

@app.on_event("startup")
def startup_event():
    """Startup tasks: Seed default demo FAQs and indexing standard campus docs."""
    try:
        db = SessionLocal()
        # Seed initial vector documents if store is empty
        initial_docs = [
            {
                "text": "B.Tech Computer Science and Engineering course duration is 4 years divided into 8 semesters. Total annual tuition fee is INR 1,25,000. Minimum attendance required to appear for end semester examinations is 75%.",
                "metadata": {"title": "B.Tech CSE Student Handbook 2026", "category": "Academics"}
            },
            {
                "text": "Campus hostel features 24x7 Wi-Fi, air-cooled rooms, mess serving 4 meals daily, laundry services, and 9:30 PM entry curfew for all resident students. Hostel fee is INR 75,000 per year.",
                "metadata": {"title": "Hostel & Housing Guidelines", "category": "Hostel"}
            },
            {
                "text": "Placement drives begin in the 7th semester (August). Major recruiters include Microsoft, Amazon, Infosys, TCS, and Wipro. Average package for CSE is 8.5 LPA with a peak package of 42 LPA.",
                "metadata": {"title": "Placement Cell Annual Report", "category": "Placements"}
            }
        ]
        rag_service.add_documents_to_index(initial_docs)
        db.close()
        logger.info("System startup seeding completed.")
    except Exception as e:
        logger.warning(f"Startup seeding warning: {e}")

app.include_router(api_router, prefix=settings.API_V1_STR)

@app.get("/")
def root():
    return {
        "status": "online",
        "service": settings.PROJECT_NAME,
        "docs_url": "/docs",
        "version": "1.0.0"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
