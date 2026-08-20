import json
import shutil
from datetime import UTC, datetime
from pathlib import Path
from uuid import UUID, uuid4

from fastapi import HTTPException, UploadFile, status

from backend.app.models.documents import DocumentMetadata


class DocumentService:
    def __init__(self, data_dir: Path, *, directory_name: str, item_label: str) -> None:
        self._documents_dir = data_dir / directory_name
        self._item_label = item_label
        self._documents_dir.mkdir(parents=True, exist_ok=True)
        self._allowed_extensions = {".pdf", ".docx"}

    def create_document(self, *, display_name: str, upload: UploadFile) -> DocumentMetadata:
        original_filename = upload.filename or ""
        extension = Path(original_filename).suffix.lower()

        if extension not in self._allowed_extensions:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Only .pdf and .docx {self._item_label} uploads are supported.",
            )

        cleaned_display_name = display_name.strip()
        if not cleaned_display_name:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Display name is required.",
            )

        document_id = uuid4()
        document_dir = self._documents_dir / str(document_id)
        document_dir.mkdir(parents=True, exist_ok=False)

        stored_file_path = document_dir / f"original{extension}"
        try:
            with stored_file_path.open("wb") as output_file:
                shutil.copyfileobj(upload.file, output_file)
        finally:
            upload.file.close()

        metadata = DocumentMetadata(
            id=document_id,
            display_name=cleaned_display_name,
            original_filename=original_filename,
            file_type=extension,
            upload_date=datetime.now(UTC),
        )
        self._write_metadata(document_dir, metadata)
        return metadata

    def list_documents(self) -> list[DocumentMetadata]:
        metadata_items: list[DocumentMetadata] = []

        for document_dir in sorted(self._documents_dir.iterdir()):
            if not document_dir.is_dir():
                continue

            metadata_path = document_dir / "metadata.json"
            if not metadata_path.exists():
                continue

            metadata_items.append(self._read_metadata(metadata_path))

        return sorted(metadata_items, key=lambda item: item.upload_date, reverse=True)

    def get_document(self, document_id: UUID) -> DocumentMetadata:
        metadata_path = self._metadata_path(document_id)
        if not metadata_path.exists():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{self._item_label.capitalize()} not found.",
            )
        return self._read_metadata(metadata_path)

    def delete_document(self, document_id: UUID) -> None:
        document_dir = self._documents_dir / str(document_id)
        if not document_dir.exists():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{self._item_label.capitalize()} not found.",
            )
        shutil.rmtree(document_dir)

    def _metadata_path(self, document_id: UUID) -> Path:
        return self._documents_dir / str(document_id) / "metadata.json"

    def _write_metadata(self, document_dir: Path, metadata: DocumentMetadata) -> None:
        metadata_path = document_dir / "metadata.json"
        metadata_path.write_text(metadata.model_dump_json(indent=2), encoding="utf-8")

    def _read_metadata(self, metadata_path: Path) -> DocumentMetadata:
        payload = json.loads(metadata_path.read_text(encoding="utf-8"))
        return DocumentMetadata.model_validate(payload)
