import json
import shutil
from datetime import UTC, datetime
from pathlib import Path
from uuid import UUID, uuid4

from fastapi import HTTPException, UploadFile, status

from backend.app.models.resumes import ResumeMetadata


class ResumeService:
    allowed_extensions = {".pdf", ".docx"}

    def __init__(self, data_dir: Path) -> None:
        self._resumes_dir = data_dir / "resumes"
        self._resumes_dir.mkdir(parents=True, exist_ok=True)

    def create_resume(self, *, display_name: str, upload: UploadFile) -> ResumeMetadata:
        original_filename = upload.filename or ""
        extension = Path(original_filename).suffix.lower()

        if extension not in self.allowed_extensions:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only .pdf and .docx resume uploads are supported.",
            )

        cleaned_display_name = display_name.strip()
        if not cleaned_display_name:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Display name is required.",
            )

        resume_id = uuid4()
        resume_dir = self._resumes_dir / str(resume_id)
        resume_dir.mkdir(parents=True, exist_ok=False)

        stored_filename = f"original{extension}"
        stored_file_path = resume_dir / stored_filename

        try:
            with stored_file_path.open("wb") as output_file:
                shutil.copyfileobj(upload.file, output_file)
        finally:
            upload.file.close()

        metadata = ResumeMetadata(
            id=resume_id,
            display_name=cleaned_display_name,
            original_filename=original_filename,
            file_type=extension,
            upload_date=datetime.now(UTC),
        )
        self._write_metadata(resume_dir, metadata)
        return metadata

    def list_resumes(self) -> list[ResumeMetadata]:
        metadata_items: list[ResumeMetadata] = []

        for resume_dir in sorted(self._resumes_dir.iterdir()):
            if not resume_dir.is_dir():
                continue
            metadata_path = resume_dir / "metadata.json"
            if not metadata_path.exists():
                continue
            metadata_items.append(self._read_metadata(metadata_path))

        return sorted(metadata_items, key=lambda item: item.upload_date, reverse=True)

    def get_resume(self, resume_id: UUID) -> ResumeMetadata:
        metadata_path = self._metadata_path(resume_id)
        if not metadata_path.exists():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Resume not found.",
            )
        return self._read_metadata(metadata_path)

    def delete_resume(self, resume_id: UUID) -> None:
        resume_dir = self._resumes_dir / str(resume_id)
        if not resume_dir.exists():
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Resume not found.",
            )
        shutil.rmtree(resume_dir)

    def _metadata_path(self, resume_id: UUID) -> Path:
        return self._resumes_dir / str(resume_id) / "metadata.json"

    def _write_metadata(self, resume_dir: Path, metadata: ResumeMetadata) -> None:
        metadata_path = resume_dir / "metadata.json"
        metadata_path.write_text(
            metadata.model_dump_json(indent=2),
            encoding="utf-8",
        )

    def _read_metadata(self, metadata_path: Path) -> ResumeMetadata:
        return ResumeMetadata.model_validate(json.loads(metadata_path.read_text(encoding="utf-8")))
