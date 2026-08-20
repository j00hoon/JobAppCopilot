from pathlib import Path
from uuid import UUID

from fastapi import UploadFile

from backend.app.models.cover_letters import CoverLetterMetadata
from backend.app.services.document_service import DocumentService


class CoverLetterService:
    def __init__(self, data_dir: Path) -> None:
        self._document_service = DocumentService(
            data_dir,
            directory_name="cover_letters",
            item_label="cover letter",
        )

    def create_cover_letter(self, *, display_name: str, upload: UploadFile) -> CoverLetterMetadata:
        metadata = self._document_service.create_document(display_name=display_name, upload=upload)
        return CoverLetterMetadata.model_validate(metadata.model_dump())

    def list_cover_letters(self) -> list[CoverLetterMetadata]:
        return [
            CoverLetterMetadata.model_validate(metadata.model_dump())
            for metadata in self._document_service.list_documents()
        ]

    def get_cover_letter(self, cover_letter_id: UUID) -> CoverLetterMetadata:
        metadata = self._document_service.get_document(cover_letter_id)
        return CoverLetterMetadata.model_validate(metadata.model_dump())

    def delete_cover_letter(self, cover_letter_id: UUID) -> None:
        self._document_service.delete_document(cover_letter_id)
