import os
import logging
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.core.config import settings

logger = logging.getLogger(__name__)

Base = declarative_base()

# Attempt connection to MySQL; if unavailable, fallback gracefully to local SQLite database
engine = None

try:
    mysql_url = settings.DATABASE_URL
    logger.info(f"Attempting connection to database: {mysql_url}")
    engine = create_engine(mysql_url, pool_pre_ping=True, echo=False)
    # Test connection
    with engine.connect() as conn:
        pass
    logger.info("Successfully connected to primary database.")
except Exception as e:
    logger.warning(f"Primary database connection failed ({e}). Falling back to SQLite database.")
    sqlite_db_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "student_chatbot.db")
    sqlite_url = f"sqlite:///{sqlite_db_path}"
    engine = create_engine(sqlite_url, connect_args={"check_same_thread": False})
    logger.info(f"Connected to SQLite fallback database at {sqlite_db_path}")

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    """Dependency for obtaining database session in FastAPI endpoints."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
