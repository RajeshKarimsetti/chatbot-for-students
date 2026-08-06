from typing import Optional
from pydantic import BaseModel
from datetime import datetime

class DocumentResponse(BaseModel):
    id: int
    title: str
    category: str
    file_name: str
    file_type: str
    file_size_kb: int
    chunk_count: int
    is_indexed: bool
    uploaded_at: datetime

    class Config:
        from_attributes = True
