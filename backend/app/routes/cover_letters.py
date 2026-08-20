from uuid import UUID

from fastapi import APIRouter, File, Form, Response, UploadFile, status

from backend.app.models.cover_letters import CoverLetterListResponse, CoverLetterMetadata
from backend.app.services.cover_letter_service import CoverLetterService


def create_cover_letter_router(cover_letter_service: CoverLetterService) -> APIRouter:
    router = APIRouter(prefix="/api/cover-letters", tags=["cover-letters"])

    @router.post("", response_model=CoverLetterMetadata, status_code=status.HTTP_201_CREATED)
    def create_cover_letter(
        display_name: str = Form(...),
        file: UploadFile = File(...),
    ) -> CoverLetterMetadata:
        return cover_letter_service.create_cover_letter(display_name=display_name, upload=file)

    @router.get("", response_model=CoverLetterListResponse)
    def list_cover_letters() -> CoverLetterListResponse:
        return CoverLetterListResponse(cover_letters=cover_letter_service.list_cover_letters())

    @router.get("/{cover_letter_id}", response_model=CoverLetterMetadata)
    def get_cover_letter(cover_letter_id: UUID) -> CoverLetterMetadata:
        return cover_letter_service.get_cover_letter(cover_letter_id)

    @router.delete("/{cover_letter_id}", status_code=status.HTTP_204_NO_CONTENT)
    def delete_cover_letter(cover_letter_id: UUID) -> Response:
        cover_letter_service.delete_cover_letter(cover_letter_id)
        return Response(status_code=status.HTTP_204_NO_CONTENT)

    return router
