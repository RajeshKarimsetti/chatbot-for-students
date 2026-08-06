from typing import Optional
from pydantic import BaseModel
from datetime import datetime

class NoticeBase(BaseModel):
    title: str
    category: str
    content: str
    target_audience: Optional[str] = "All"
    priority: Optional[str] = "Medium"
    is_active: Optional[bool] = True

class NoticeCreate(NoticeBase):
    pass

class NoticeResponse(NoticeBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
