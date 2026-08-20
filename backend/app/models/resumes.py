from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ResumeMetadata(BaseModel):
    id: UUID
    display_name: str = Field(min_length=1)
    original_filename: str
    file_type: str
    upload_date: datetime


class ResumeListResponse(BaseModel):
    resumes: list[ResumeMetadata]
