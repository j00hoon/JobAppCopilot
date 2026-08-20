from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field

from backend.app.models.documents import DocumentMetadata


class ResumeMetadata(DocumentMetadata):
    pass


class ResumeListResponse(BaseModel):
    resumes: list[ResumeMetadata]
