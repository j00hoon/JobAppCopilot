# AGENTS.md

## Project

Build a local-first Job Application Assistant in phases.

로컬 우선(Local-first) 방식의 Job Application Assistant를 단계적으로 구축한다.

This repository is for Phase 1 planning and implementation scaffolding only. Do not build the entire application at once. Deliver features incrementally and preserve the project constraints below.

이 저장소는 Phase 1 기획과 구현용 기초 구조 정리에만 사용한다. 애플리케이션 전체를 한 번에 만들지 말고, 아래 제약을 지키면서 기능을 점진적으로 추가한다.

## Product Goals

The application helps a user manage job applications and supporting documents locally, analyze job descriptions against verified user documents, and generate safe AI-assisted resume and cover letter improvements without fabricating experience.

이 애플리케이션은 사용자가 지원 이력과 관련 문서를 로컬에서 관리하고, 검증된 사용자 문서를 기준으로 채용 공고를 분석하며, 경력을 지어내지 않는 안전한 AI 기반 이력서 및 커버레터 개선을 수행하도록 돕는다.

## Phase 1 Stack Requirements

Phase 1에 필요한 기술 스택은 아래와 같다.

### Frontend

- Next.js
- Next.js
- React
- React
- TypeScript
- TypeScript
- Tailwind CSS
- Tailwind CSS
- shadcn/ui
- shadcn/ui

### Backend

- Python
- Python
- FastAPI
- FastAPI

### Storage

- No database in Phase 1
- Phase 1에서는 데이터베이스를 사용하지 않는다
- Use local filesystem storage
- 로컬 파일 시스템을 저장소로 사용한다
- Use JSON metadata files where needed
- 필요한 경우 JSON 메타데이터 파일을 사용한다
- The existing Excel file remains the primary job application data format
- 기존 Excel 파일을 주요 지원 이력 데이터 형식으로 유지한다

## Non-Negotiable Product Rules

제품 차원에서 반드시 지켜야 하는 규칙이다.

1. Original uploaded resumes and cover letters must never be modified.  
   업로드된 원본 이력서와 커버레터는 절대 수정하면 안 된다.
2. AI-generated outputs must always be stored as new versions.  
   AI가 생성한 결과물은 항상 새 버전으로 저장해야 한다.
3. The system must never invent skills, employment history, projects, metrics, education, certifications, or experience.  
   시스템은 기술, 경력, 프로젝트, 수치 성과, 학력, 자격증, 경험을 절대 지어내면 안 된다.
4. Resume optimization may improve wording only when grounded in verified source material.  
   이력서 최적화는 검증된 원문 자료에 근거한 표현 개선만 허용된다.
5. Cover letter generation and optimization may use only verified experience from uploaded materials or explicitly user-provided data.  
   커버레터 생성 및 최적화는 업로드된 자료 또는 사용자가 명시적으로 제공한 검증된 정보만 사용해야 한다.
6. Excel import and export must preserve the user's existing column structure exactly.  
   Excel 가져오기와 내보내기는 사용자의 기존 컬럼 구조를 정확히 유지해야 한다.
7. When adding a job, the system must check whether the company already exists in the imported Excel data.  
   새 지원 항목을 추가할 때, 해당 회사가 이미 가져온 Excel 데이터에 존재하는지 확인해야 한다.
8. Analytics should remain intentionally simple in Phase 1.  
   Phase 1의 Analytics는 의도적으로 단순하게 유지해야 한다.

## Phase 1 Navigation

Phase 1의 주요 내비게이션 구조는 아래와 같다.

### Jobs

- All Jobs
- 전체 지원 목록
- Add Job
- 지원 항목 추가
- Import & Export
- 가져오기 및 내보내기

### Documents

- Resumes
- 이력서
- Cover Letters
- 커버레터

### Analytics

- Simple summary views only for Phase 1
- Phase 1에서는 단순 요약 화면만 제공한다

## Phase 1 Core Features

1. Upload multiple resumes and cover letters.  
   여러 개의 이력서와 커버레터를 업로드할 수 있어야 한다.
2. Assign a name and category to each uploaded document.  
   각 업로드 문서에 이름과 카테고리를 지정할 수 있어야 한다.
3. Preserve immutable originals.  
   원본 파일은 변경 불가능한 상태로 보존해야 한다.
4. Store AI-generated documents as separate versions.  
   AI 생성 문서는 별도의 버전으로 저장해야 한다.
5. Show before/after differences for document changes.  
   문서 변경 전후 차이를 보여줘야 한다.
6. Analyze pasted job descriptions against uploaded documents.  
   붙여넣은 채용 공고를 업로드된 문서와 비교 분석해야 한다.
7. Return structured job-match analysis.  
   구조화된 job-match 분석 결과를 반환해야 한다.
8. Recommend the best resume for a job.  
   특정 공고에 가장 적합한 이력서를 추천해야 한다.
9. Optimize resume wording for a job without fabricating experience.  
   경험을 지어내지 않는 범위에서 해당 공고에 맞게 이력서 문구를 최적화해야 한다.
10. Optimize or generate cover-letter content using only verified experience.  
   검증된 경험만 사용해 커버레터 내용을 최적화하거나 생성해야 한다.
11. Import and export the existing Excel format without changing its columns.  
   기존 Excel 형식을 컬럼 변경 없이 가져오고 내보낼 수 있어야 한다.
12. Detect whether a company already exists when adding a job entry.  
   새 지원 항목 추가 시 동일 회사가 이미 존재하는지 확인해야 한다.
13. Keep Analytics lightweight and local.  
   Analytics는 가볍고 로컬 중심으로 유지해야 한다.

## Required Match Analysis Output

Every job-match analysis response should support these fields:

모든 job-match 분석 응답은 아래 필드를 지원해야 한다.

- Overall Match
- 전체 적합도
- Required Skills Match
- 필수 기술 적합도
- Preferred Skills Match
- 우대 기술 적합도
- Experience Level Match
- 경력 수준 적합도
- Domain Match
- 도메인 적합도
- Location Compatibility
- 근무 지역 적합도
- Work Authorization Compatibility
- 취업 가능 자격 적합도
- Hybrid/Remote Compatibility
- 하이브리드/원격 근무 적합도
- Compensation Compatibility when data exists
- 보상 정보가 있을 경우 보상 적합도
- Recommendation: Strong Match / Apply / Maybe / Skip
- 추천 결과: Strong Match / Apply / Maybe / Skip
- Strong Skills
- 강점 기술
- Partial Matches
- 부분적으로 맞는 항목
- Missing Skills
- 부족한 기술
- Underrepresented Skills already owned by the user
- 사용자가 보유했지만 이력서에 약하게 드러난 기술
- Potential Interview Gaps
- 예상 면접 보완 포인트

## Engineering Rules

구현 시 따라야 하는 엔지니어링 규칙이다.

### Architecture

- Keep frontend and backend separated.
- 프론트엔드와 백엔드는 분리한다.
- Use REST APIs between frontend and backend.
- 프론트엔드와 백엔드 간 통신은 REST API로 한다.
- Keep components modular and reusable.
- 컴포넌트는 모듈화하고 재사용 가능하게 유지한다.
- Keep AI logic on the backend.
- AI 로직은 백엔드에 둔다.

### Backend Rules

- Use FastAPI for HTTP APIs.
- HTTP API는 FastAPI로 구현한다.
- Use Pydantic models for request and response schemas.
- 요청 및 응답 스키마는 Pydantic 모델을 사용한다.
- Isolate service logic from route handlers.
- 서비스 로직은 라우트 핸들러와 분리한다.
- Keep filesystem access behind dedicated service modules.
- 파일 시스템 접근은 전용 서비스 모듈 뒤로 숨긴다.
- Use explicit versioned API routes such as `/api/v1/...`.
- `/api/v1/...` 같은 명시적 버전 API 경로를 사용한다.

### Frontend Rules

- Use TypeScript types for all frontend models.
- 모든 프론트엔드 모델에 TypeScript 타입을 사용한다.
- Prefer server-safe, modular UI composition.
- 서버 환경에서도 안전한 모듈형 UI 구성을 우선한다.
- Use shadcn/ui as the base component system.
- 기본 컴포넌트 시스템으로 shadcn/ui를 사용한다.
- Keep feature logic grouped by domain, not by file type alone.
- 기능 로직은 파일 종류보다 도메인 기준으로 묶는다.

### Data Handling Rules

- Do not introduce a database in Phase 1.
- Phase 1에서는 데이터베이스를 도입하지 않는다.
- Do not mutate original files after upload.
- 업로드 후 원본 파일을 변경하지 않는다.
- Use JSON metadata for document indexing, versioning, and analysis outputs where appropriate.
- 문서 인덱싱, 버전 관리, 분석 결과 저장에는 적절히 JSON 메타데이터를 사용한다.
- Treat the Excel file as the source of truth for job application records in Phase 1.
- Phase 1에서 지원 이력 데이터의 기준 원본은 Excel 파일로 본다.
- Preserve file lineage between original documents and derived versions.
- 원본 문서와 파생 버전 사이의 계보를 유지해야 한다.

### Security Rules

- Store secrets only in environment variables.
- 비밀 정보는 환경 변수에만 저장한다.
- Never expose the OpenAI API key to the frontend.
- OpenAI API 키를 프론트엔드에 절대 노출하지 않는다.
- Never send raw secret values to logs, UI, or persisted metadata.
- 실제 비밀값을 로그, UI, 저장 메타데이터에 남기지 않는다.

### Scope Control

- Do not introduce authentication in Phase 1.
- Phase 1에서는 인증 기능을 도입하지 않는다.
- Do not implement scraping.
- 스크래핑을 구현하지 않는다.
- Do not implement automatic job application.
- 자동 지원 기능을 구현하지 않는다.
- Build features incrementally.
- 기능은 점진적으로 구현한다.
- Do not modify unrelated files unnecessarily.
- 관련 없는 파일은 불필요하게 수정하지 않는다.

## Suggested Storage Model

Use the local filesystem with clear separation between source files, generated files, and metadata.

원본 파일, 생성 파일, 메타데이터를 명확히 분리한 로컬 파일 시스템 구조를 사용한다.

- `data/uploads/` for immutable original documents
- `data/uploads/`는 변경 불가한 원본 문서 저장용
- `data/generated/` for AI-generated resume or cover letter versions
- `data/generated/`는 AI 생성 이력서/커버레터 버전 저장용
- `data/metadata/` for JSON indexes and document/job metadata
- `data/metadata/`는 JSON 인덱스 및 문서/지원 메타데이터 저장용
- `data/analysis/` for persisted match analysis results if needed
- `data/analysis/`는 필요한 경우 분석 결과 저장용
- `data/imports/` for imported Excel files
- `data/imports/`는 가져온 Excel 파일 저장용
- `data/exports/` for generated Excel exports
- `data/exports/`는 생성된 Excel 내보내기 파일 저장용

## Document Versioning Rules

- Each uploaded document gets a stable document ID.
- 각 업로드 문서에는 안정적인 document ID를 부여한다.
- Each generated variant gets its own version ID.
- 생성된 각 변형본에는 별도의 version ID를 부여한다.
- Metadata must record:
- 메타데이터에는 아래 정보를 기록해야 한다:
  - source document ID
  - 원본 document ID
  - version ID
  - version ID
  - document type
  - 문서 유형
  - user label/category
  - 사용자 라벨/카테고리
  - original filename
  - 원본 파일명
  - created timestamp
  - 생성 시각
  - derivation source
  - 파생 출처
- The system should support diff comparisons between any source version and generated version.
- 시스템은 원본 버전과 생성 버전 간 diff 비교를 지원해야 한다.

## Implementation Guidance

Build in small vertical slices. A recommended order:

작은 단위의 수직 슬라이스 방식으로 구현한다. 권장 순서는 아래와 같다.

1. Repository scaffolding and architecture docs  
   저장소 기본 구조와 아키텍처 문서
2. Frontend shell and navigation  
   프론트엔드 기본 셸과 내비게이션
3. Backend app skeleton and health endpoints  
   백엔드 기본 앱 구조와 health 엔드포인트
4. Local file upload pipeline and metadata indexing  
   로컬 파일 업로드 파이프라인과 메타데이터 인덱싱
5. Excel import/export pipeline  
   Excel 가져오기/내보내기 파이프라인
6. Job description analysis flow  
   채용 공고 분석 플로우
7. Resume recommendation logic  
   이력서 추천 로직
8. Safe resume and cover letter generation flow  
   안전한 이력서/커버레터 생성 플로우
9. Simple analytics summaries  
   단순한 Analytics 요약 기능

## Definition Of Done For Future Changes

A feature is not complete unless:

아래 조건을 만족하지 못하면 기능이 완료된 것으로 보지 않는다.

- It respects all non-negotiable product rules.
- 반드시 모든 제품 핵심 규칙을 준수해야 한다.
- It preserves local-first storage behavior.
- 로컬 우선 저장 방식을 유지해야 한다.
- It does not add a database or authentication.
- 데이터베이스나 인증을 추가하지 않아야 한다.
- It includes clear API schemas and typed frontend integration points.
- 명확한 API 스키마와 타입이 지정된 프론트엔드 연동 지점을 포함해야 한다.
- It avoids modifying original uploaded files.
- 업로드된 원본 파일을 수정하지 않아야 한다.
- It keeps generated artifacts traceable to verified source material.
- 생성된 결과물이 검증된 원본 자료를 추적 가능해야 한다.
