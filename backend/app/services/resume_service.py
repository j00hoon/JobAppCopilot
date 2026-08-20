from pathlib import Path
from uuid import UUID

from fastapi import UploadFile

from backend.app.models.resumes import ResumeMetadata
from backend.app.services.document_service import DocumentService


class ResumeService:
    def __init__(self, data_dir: Path) -> None:
        self._document_service = DocumentService(
            data_dir,
            directory_name="resumes",
            item_label="resume",
        )

    def create_resume(self, *, display_name: str, upload: UploadFile) -> ResumeMetadata:
        metadata = self._document_service.create_document(display_name=display_name, upload=upload)
        return ResumeMetadata.model_validate(metadata.model_dump())

    def list_resumes(self) -> list[ResumeMetadata]:
        return [
            ResumeMetadata.model_validate(metadata.model_dump())
            for metadata in self._document_service.list_documents()
        ]

    def get_resume(self, resume_id: UUID) -> ResumeMetadata:
        metadata = self._document_service.get_document(resume_id)
        return ResumeMetadata.model_validate(metadata.model_dump())

    def delete_resume(self, resume_id: UUID) -> None:
        self._document_service.delete_document(resume_id)
