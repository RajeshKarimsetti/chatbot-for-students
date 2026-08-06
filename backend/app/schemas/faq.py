from typing import Optional
from pydantic import BaseModel
from datetime import datetime

class FAQBase(BaseModel):
    category: str
    question: str
    answer: str
    tags: Optional[str] = None
    is_published: Optional[bool] = True

class FAQCreate(FAQBase):
    pass

class FAQUpdate(BaseModel):
    category: Optional[str] = None
    question: Optional[str] = None
    answer: Optional[str] = None
    tags: Optional[str] = None
    is_published: Optional[bool] = None

class FAQResponse(FAQBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
