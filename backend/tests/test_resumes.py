from pathlib import Path

from fastapi.testclient import TestClient

from backend.app.main import create_app


def test_create_and_list_resume(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setenv("JOB_APP_DATA_DIR", str(tmp_path))
    client = TestClient(create_app())

    response = client.post(
        "/api/resumes",
        data={"display_name": "Backend Resume"},
        files={
            "file": (
                "resume.pdf",
                b"%PDF-1.4 sample",
                "application/pdf",
            )
        },
    )

    assert response.status_code == 201
    body = response.json()
    resume_id = body["id"]
    assert body["display_name"] == "Backend Resume"
    assert body["original_filename"] == "resume.pdf"
    assert body["file_type"] == ".pdf"
    assert body["upload_date"]

    stored_file = tmp_path / "resumes" / resume_id / "original.pdf"
    stored_metadata = tmp_path / "resumes" / resume_id / "metadata.json"
    assert stored_file.exists()
    assert stored_metadata.exists()

    list_response = client.get("/api/resumes")
    assert list_response.status_code == 200
    resumes = list_response.json()["resumes"]
    assert len(resumes) == 1
    assert resumes[0]["id"] == resume_id


def test_get_and_delete_resume(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setenv("JOB_APP_DATA_DIR", str(tmp_path))
    client = TestClient(create_app())

    create_response = client.post(
        "/api/resumes",
        data={"display_name": "Delete Me"},
        files={
            "file": (
                "resume.docx",
                b"PK sample docx",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            )
        },
    )
    resume_id = create_response.json()["id"]

    get_response = client.get(f"/api/resumes/{resume_id}")
    assert get_response.status_code == 200
    assert get_response.json()["display_name"] == "Delete Me"

    delete_response = client.delete(f"/api/resumes/{resume_id}")
    assert delete_response.status_code == 204
    assert not (tmp_path / "resumes" / resume_id).exists()

    missing_response = client.get(f"/api/resumes/{resume_id}")
    assert missing_response.status_code == 404


def test_rejects_invalid_file_type(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setenv("JOB_APP_DATA_DIR", str(tmp_path))
    client = TestClient(create_app())

    response = client.post(
        "/api/resumes",
        data={"display_name": "Invalid Resume"},
        files={"file": ("resume.txt", b"plain text", "text/plain")},
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Only .pdf and .docx resume uploads are supported."
