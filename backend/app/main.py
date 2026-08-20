from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.app.config import get_config
from backend.app.routes.resumes import create_resume_router
from backend.app.services.resume_service import ResumeService


def create_app() -> FastAPI:
    config = get_config()
    resume_service = ResumeService(config.data_dir)

    app = FastAPI(title="Job Application Assistant API")

    app.add_middleware(
        CORSMiddleware,
        allow_origin_regex=r"http://(localhost|127\.0\.0\.1)(:\d+)?",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.get("/api/health")
    def health_check() -> dict[str, str]:
        return {"status": "ok"}

    app.include_router(create_resume_router(resume_service))

    return app


app = create_app()
