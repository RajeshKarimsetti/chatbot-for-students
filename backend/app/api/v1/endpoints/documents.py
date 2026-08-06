import os
import shutil
from typing import List
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.config import settings
from app.models.document import UploadedDocument
from app.schemas.document import DocumentResponse
from app.services.document_processor import DocumentProcessor
from app.services.rag_service import rag_service

router = APIRouter()

@router.post("/upload", response_model=DocumentResponse)
async def upload_document(
    file: UploadFile = File(...),
    title: str = Form(...),
    category: str = Form(...),
    db: Session = Depends(get_db)
):
    """Upload PDF, DOCX, or CSV document and trigger vector indexing."""
    filename = file.filename
    ext = filename.split(".")[-1].lower() if "." in filename else ""
    if ext not in ["pdf", "docx", "csv", "txt"]:
        raise HTTPException(status_code=400, detail="Unsupported file format. Please upload PDF, DOCX, or CSV.")

    saved_filepath = os.path.join(settings.UPLOADS_DIR, filename)
    with open(saved_filepath, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_size_kb = int(os.path.getsize(saved_filepath) / 1024)

    # Extract text & chunk
    text_content = DocumentProcessor.extract_text(saved_filepath, ext)
    chunks = DocumentProcessor.chunk_text(text_content)

    # Vectorize and add to RAG index
    docs_to_index = [
        {
            "text": chunk,
            "metadata": {
                "title": title,
                "category": category,
                "file_name": filename,
                "chunk_idx": idx
            }
        }
        for idx, chunk in enumerate(chunks)
    ]
    rag_service.add_documents_to_index(docs_to_index)

    # Save metadata record in MySQL database
    db_doc = UploadedDocument(
        title=title,
        category=category,
        file_name=filename,
        file_path=saved_filepath,
        file_type=ext,
        file_size_kb=file_size_kb,
        chunk_count=len(chunks),
        is_indexed=True
    )
    db.add(db_doc)
    db.commit()
    db.refresh(db_doc)

    return db_doc

@router.get("/list", response_model=List[DocumentResponse])
def list_documents(db: Session = Depends(get_db)):
    """List all uploaded institutional handbook documents."""
    return db.query(UploadedDocument).order_by(UploadedDocument.uploaded_at.desc()).all()

@router.delete("/{doc_id}")
def delete_document(doc_id: int, db: Session = Depends(get_db)):
    """Delete an uploaded document record."""
    doc = db.query(UploadedDocument).filter(UploadedDocument.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found.")
    
    if os.path.exists(doc.file_path):
        try:
            os.remove(doc.file_path)
        except Exception:
            pass

    db.delete(doc)
    db.commit()
    return {"message": "Document deleted successfully."}
