# Proposed Directory Structure

제안하는 디렉터리 구조

```text
JobAppCopilot/
|-- AGENTS.md
|-- README.md
|-- DIRECTORY_STRUCTURE.md
|-- frontend/
|   |-- package.json
|   |-- next.config.ts
|   |-- tsconfig.json
|   |-- postcss.config.js
|   |-- tailwind.config.ts
|   |-- components.json
|   |-- public/
|   |-- src/
|   |   |-- app/
|   |   |   |-- layout.tsx
|   |   |   |-- page.tsx
|   |   |   |-- jobs/
|   |   |   |   |-- page.tsx
|   |   |   |   |-- add/
|   |   |   |   |   `-- page.tsx
|   |   |   |   `-- import-export/
|   |   |   |       `-- page.tsx
|   |   |   |-- documents/
|   |   |   |   |-- resumes/
|   |   |   |   |   `-- page.tsx
|   |   |   |   `-- cover-letters/
|   |   |   |       `-- page.tsx
|   |   |   `-- analytics/
|   |   |       `-- page.tsx
|   |   |-- components/
|   |   |   |-- ui/
|   |   |   |-- layout/
|   |   |   |-- jobs/
|   |   |   |-- documents/
|   |   |   `-- analytics/
|   |   |-- features/
|   |   |   |-- jobs/
|   |   |   |-- documents/
|   |   |   |-- analysis/
|   |   |   `-- analytics/
|   |   |-- lib/
|   |   |   |-- api/
|   |   |   |-- constants/
|   |   |   |-- formatters/
|   |   |   `-- utils/
|   |   |-- types/
|   |   |   |-- api.ts
|   |   |   |-- documents.ts
|   |   |   |-- jobs.ts
|   |   |   `-- analysis.ts
|   |   `-- styles/
|   |       `-- globals.css
|   `-- tests/
|
|-- backend/
|   |-- requirements.txt
|   |-- app/
|   |   |-- main.py
|   |   |-- api/
|   |   |   `-- v1/
|   |   |       |-- router.py
|   |   |       |-- health.py
|   |   |       |-- jobs.py
|   |   |       |-- documents.py
|   |   |       |-- analysis.py
|   |   |       `-- imports.py
|   |   |-- core/
|   |   |   |-- config.py
|   |   |   `-- logging.py
|   |   |-- models/
|   |   |   |-- jobs.py
|   |   |   |-- documents.py
|   |   |   `-- analysis.py
|   |   |-- services/
|   |   |   |-- document_service.py
|   |   |   |-- versioning_service.py
|   |   |   |-- excel_service.py
|   |   |   |-- analysis_service.py
|   |   |   `-- diff_service.py
|   |   |-- repositories/
|   |   |   |-- filesystem_repository.py
|   |   |   `-- metadata_repository.py
|   |   |-- utils/
|   |   |   |-- ids.py
|   |   |   `-- timestamps.py
|   |   `-- tests/
|   `-- scripts/
|
|-- data/
|   |-- uploads/
|   |   |-- resumes/
|   |   `-- cover-letters/
|   |-- generated/
|   |   |-- resumes/
|   |   `-- cover-letters/
|   |-- metadata/
|   |   |-- documents/
|   |   |-- jobs/
|   |   `-- analysis/
|   |-- imports/
|   |-- exports/
|   `-- diffs/
|
|-- docs/
|   |-- api-contracts/
|   |-- prompts/
|   `-- decisions/
|
`-- .env.example
```

## Notes

설명 메모

- `frontend/` and `backend/` stay fully separated and communicate only through REST APIs.
- `frontend/`와 `backend/`는 완전히 분리하고 REST API로만 통신한다.
- `data/` is local-only Phase 1 storage and replaces any database need.
- `data/`는 Phase 1의 로컬 전용 저장소이며 데이터베이스를 대체한다.
- `docs/api-contracts/` is reserved for request/response examples and schema notes as the API grows.
- `docs/api-contracts/`는 API가 확장될 때 요청/응답 예시와 스키마 메모를 위한 공간이다.
- `docs/decisions/` can capture architecture choices before implementation gets large.
- `docs/decisions/`에는 구현이 커지기 전에 아키텍처 결정 사항을 기록할 수 있다.
