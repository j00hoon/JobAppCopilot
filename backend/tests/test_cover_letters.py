from pathlib import Path

from fastapi.testclient import TestClient

from backend.app.main import create_app


def test_create_and_list_cover_letter(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setenv("JOB_APP_DATA_DIR", str(tmp_path))
    client = TestClient(create_app())

    response = client.post(
        "/api/cover-letters",
        data={"display_name": "Product Cover Letter"},
        files={
            "file": (
                "cover-letter.pdf",
                b"%PDF-1.4 sample",
                "application/pdf",
            )
        },
    )

    assert response.status_code == 201
    body = response.json()
    cover_letter_id = body["id"]
    assert body["display_name"] == "Product Cover Letter"
    assert body["original_filename"] == "cover-letter.pdf"
    assert body["file_type"] == ".pdf"
    assert body["upload_date"]

    stored_file = tmp_path / "cover_letters" / cover_letter_id / "original.pdf"
    stored_metadata = tmp_path / "cover_letters" / cover_letter_id / "metadata.json"
    assert stored_file.exists()
    assert stored_metadata.exists()

    list_response = client.get("/api/cover-letters")
    assert list_response.status_code == 200
    cover_letters = list_response.json()["cover_letters"]
    assert len(cover_letters) == 1
    assert cover_letters[0]["id"] == cover_letter_id


def test_get_and_delete_cover_letter(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setenv("JOB_APP_DATA_DIR", str(tmp_path))
    client = TestClient(create_app())

    create_response = client.post(
        "/api/cover-letters",
        data={"display_name": "Delete Me"},
        files={
            "file": (
                "cover-letter.docx",
                b"PK sample docx",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            )
        },
    )
    cover_letter_id = create_response.json()["id"]

    get_response = client.get(f"/api/cover-letters/{cover_letter_id}")
    assert get_response.status_code == 200
    assert get_response.json()["display_name"] == "Delete Me"

    delete_response = client.delete(f"/api/cover-letters/{cover_letter_id}")
    assert delete_response.status_code == 204
    assert not (tmp_path / "cover_letters" / cover_letter_id).exists()

    missing_response = client.get(f"/api/cover-letters/{cover_letter_id}")
    assert missing_response.status_code == 404


def test_rejects_invalid_cover_letter_file_type(tmp_path: Path, monkeypatch) -> None:
    monkeypatch.setenv("JOB_APP_DATA_DIR", str(tmp_path))
    client = TestClient(create_app())

    response = client.post(
        "/api/cover-letters",
        data={"display_name": "Invalid Cover Letter"},
        files={"file": ("cover-letter.txt", b"plain text", "text/plain")},
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Only .pdf and .docx cover letter uploads are supported."
