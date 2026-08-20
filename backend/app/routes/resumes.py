from uuid import UUID

from fastapi import APIRouter, File, Form, Response, UploadFile, status

from backend.app.models.resumes import ResumeListResponse, ResumeMetadata
from backend.app.services.resume_service import ResumeService


def create_resume_router(resume_service: ResumeService) -> APIRouter:
    router = APIRouter(prefix="/api/resumes", tags=["resumes"])

    @router.post("", response_model=ResumeMetadata, status_code=status.HTTP_201_CREATED)
    def create_resume(
        display_name: str = Form(...),
        file: UploadFile = File(...),
    ) -> ResumeMetadata:
        return resume_service.create_resume(display_name=display_name, upload=file)

    @router.get("", response_model=ResumeListResponse)
    def list_resumes() -> ResumeListResponse:
        return ResumeListResponse(resumes=resume_service.list_resumes())

    @router.get("/{resume_id}", response_model=ResumeMetadata)
    def get_resume(resume_id: UUID) -> ResumeMetadata:
        return resume_service.get_resume(resume_id)

    @router.delete("/{resume_id}", status_code=status.HTTP_204_NO_CONTENT)
    def delete_resume(resume_id: UUID) -> Response:
        resume_service.delete_resume(resume_id)
        return Response(status_code=status.HTTP_204_NO_CONTENT)

    return router
