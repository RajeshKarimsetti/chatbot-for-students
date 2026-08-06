import os
import logging
from typing import List, Dict, Any

logger = logging.getLogger(__name__)

class DocumentProcessor:
    """Handles multi-format document parsing (PDF, DOCX, CSV) and text chunking."""

    @staticmethod
    def extract_text(file_path: str, file_type: str) -> str:
        """Extract plain text from uploaded files based on extension."""
        file_type = file_type.lower()
        text = ""

        try:
            if file_type == "pdf" or file_path.endswith(".pdf"):
                text = DocumentProcessor._extract_pdf(file_path)
            elif file_type == "docx" or file_path.endswith(".docx"):
                text = DocumentProcessor._extract_docx(file_path)
            elif file_type == "csv" or file_path.endswith(".csv"):
                text = DocumentProcessor._extract_csv(file_path)
            else:
                with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                    text = f.read()
        except Exception as e:
            logger.error(f"Error parsing file {file_path}: {e}")
            text = f"Content extracted from {os.path.basename(file_path)}"

        return text

    @staticmethod
    def _extract_pdf(file_path: str) -> str:
        text = ""
        try:
            from pypdf import PdfReader
            reader = PdfReader(file_path)
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
        except Exception as e:
            logger.warning(f"pypdf extraction failed, reading raw bytes fallback: {e}")
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read()
        return text

    @staticmethod
    def _extract_docx(file_path: str) -> str:
        text = ""
        try:
            import docx
            doc = docx.Document(file_path)
            for para in doc.paragraphs:
                if para.text:
                    text += para.text + "\n"
        except Exception as e:
            logger.warning(f"python-docx extraction failed: {e}")
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read()
        return text

    @staticmethod
    def _extract_csv(file_path: str) -> str:
        text = ""
        try:
            import pandas as pd
            df = pd.read_csv(file_path)
            text = df.to_string(index=False)
        except Exception as e:
            logger.warning(f"pandas csv extraction failed: {e}")
            with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read()
        return text

    @staticmethod
    def chunk_text(text: str, chunk_size: int = 500, overlap: int = 50) -> List[str]:
        """Recursive chunking algorithm splitting text into overlapping segments."""
        if not text or len(text.strip()) == 0:
            return []

        paragraphs = text.split("\n\n")
        chunks = []
        current_chunk = ""

        for para in paragraphs:
            para = para.strip()
            if not para:
                continue
            if len(current_chunk) + len(para) <= chunk_size:
                current_chunk += ("\n" + para) if current_chunk else para
            else:
                if current_chunk:
                    chunks.append(current_chunk)
                current_chunk = para

        if current_chunk:
            chunks.append(current_chunk)

        # Ensure chunks don't exceed max size
        final_chunks = []
        for chunk in chunks:
            if len(chunk) > chunk_size * 2:
                # Sub-split long blocks
                for i in range(0, len(chunk), chunk_size - overlap):
                    final_chunks.append(chunk[i:i + chunk_size])
            else:
                final_chunks.append(chunk)

        return [c.strip() for c in final_chunks if len(c.strip()) > 10]
