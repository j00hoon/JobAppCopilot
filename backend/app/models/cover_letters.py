from pydantic import BaseModel

from backend.app.models.documents import DocumentMetadata


class CoverLetterMetadata(DocumentMetadata):
    pass


class CoverLetterListResponse(BaseModel):
    cover_letters: list[CoverLetterMetadata]
