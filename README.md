# Job Application Assistant

잡 어플리케이션 어시스턴트

Local-first Job Application Assistant for managing applications, resumes, cover letters, and job-match analysis without introducing a database in Phase 1.

Phase 1에서 데이터베이스를 도입하지 않고, 지원 이력, 이력서, 커버레터, 공고 적합도 분석을 로컬 우선 방식으로 관리하기 위한 Job Application Assistant 프로젝트다.

## Run Order

실행 순서

### 1. Open the project folder in VS Code

### 1. VS Code에서 프로젝트 폴더 열기

Open:

열기:

`C:\Users\j00ho\OneDrive\Desktop\Baik\Career\JobAppCopilot`

### 2. Activate the Python virtual environment

### 2. Python 가상환경 활성화

If you restarted VS Code or opened a new terminal, activate `venv` again:

VS Code를 다시 시작했거나 새 터미널을 열었다면 `venv`를 다시 활성화한다:

```powershell
cd C:\Users\j00ho\OneDrive\Desktop\Baik\Career\JobAppCopilot
.\.venv\Scripts\Activate.ps1
```

If activation succeeds, the terminal usually shows `(.venv)` at the front.

정상적으로 활성화되면 터미널 앞에 보통 `(.venv)`가 표시된다.

### 3. Start the backend

### 3. 백엔드 실행

Run this in the project root:

프로젝트 루트에서 아래 명령을 실행한다:

```powershell
cd C:\Users\j00ho\OneDrive\Desktop\Baik\Career\JobAppCopilot
.\.venv\Scripts\python -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
```

Health check URL:

헬스 체크 주소:

`http://127.0.0.1:8000/api/health`

Expected response:

예상 응답:

```json
{"status":"ok"}
```

### 4. Start the frontend

### 4. 프론트엔드 실행

Open a new terminal and run:

새 터미널을 열고 아래 명령을 실행한다:

```powershell
cd C:\Users\j00ho\OneDrive\Desktop\Baik\Career\JobAppCopilot\frontend
npm run dev
```

Frontend URL:

프론트엔드 주소:

`http://localhost:3000`

### 5. Check the frontend environment variable

### 5. 프론트엔드 환경변수 확인

The frontend uses `NEXT_PUBLIC_API_BASE_URL` to call the backend.

프론트엔드는 `NEXT_PUBLIC_API_BASE_URL` 환경변수로 백엔드를 호출한다.

Create `frontend/.env.local` if needed:

필요하면 `frontend/.env.local` 파일을 만든다:

```env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

### 6. If you see 404 Not Found

### 6. `404 Not Found`가 보일 때

- `http://localhost:3000` is the frontend home page
- `http://localhost:3000`은 프론트 홈 화면이다
- `http://127.0.0.1:8000/api/health` is the backend health endpoint
- `http://127.0.0.1:8000/api/health`는 백엔드 헬스체크 엔드포인트다
- `http://127.0.0.1:8000/` may return `404 Not Found` because no root route exists yet
- 아직 루트 라우트가 없기 때문에 `http://127.0.0.1:8000/`은 `404 Not Found`가 나올 수 있다

## Phase 1 Intent

This repository is currently focused on architecture and implementation rules, not full feature delivery. The project will be built incrementally with a separated frontend and backend:

현재 이 저장소는 전체 기능 구현보다 아키텍처와 구현 규칙 정리에 초점을 둔다. 프로젝트는 프론트엔드와 백엔드를 분리한 상태로 점진적으로 구축한다.

- `frontend/`: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui
- `frontend/`: Next.js, React, TypeScript, Tailwind CSS, shadcn/ui
- `backend/`: Python, FastAPI, Pydantic
- `backend/`: Python, FastAPI, Pydantic
- `data/`: local filesystem storage plus JSON metadata
- `data/`: 로컬 파일 시스템 저장소와 JSON 메타데이터

The user's existing Excel file remains the primary format for job application records.

사용자의 기존 Excel 파일은 지원 이력 데이터의 기본 형식으로 유지한다.

## Architecture Overview

아키텍처 개요

### Frontend

The frontend will provide local UI workflows for:

프론트엔드는 아래 기능을 위한 로컬 UI 흐름을 제공한다.

- Jobs
- 지원 이력
- Documents
- 문서 관리
- Analytics
- 분석

It should use typed API clients, modular feature folders, and reusable UI components built on shadcn/ui.

타입이 지정된 API 클라이언트, 기능 단위의 모듈형 폴더 구조, shadcn/ui 기반 재사용 컴포넌트를 사용해야 한다.

### Backend

The backend will expose REST endpoints for:

백엔드는 아래 기능을 위한 REST 엔드포인트를 제공한다.

- document upload and version tracking
- 문서 업로드 및 버전 추적
- job import/export
- 지원 이력 가져오기/내보내기
- job description analysis
- 채용 공고 분석
- resume recommendation
- 이력서 추천
- safe content optimization
- 검증 기반 안전한 문구 최적화

Business logic should live in service modules, while route handlers remain thin. Pydantic models define all request and response shapes.

비즈니스 로직은 서비스 모듈에 두고, 라우트 핸들러는 가볍게 유지한다. 모든 요청/응답 형식은 Pydantic 모델로 정의한다.

### Storage

Phase 1 uses local filesystem storage only:

Phase 1은 로컬 파일 시스템 저장소만 사용한다.

- original uploads are stored immutably
- 원본 업로드 파일은 변경 불가능하게 저장한다
- generated documents are stored as separate versions
- 생성 문서는 별도 버전으로 저장한다
- JSON metadata tracks lineage, labels, categories, and analysis results
- JSON 메타데이터로 계보, 라벨, 카테고리, 분석 결과를 추적한다
- Excel files remain the source of truth for application rows
- Excel 파일은 지원 이력 행 데이터의 기준 원본으로 유지한다

## Core Product Constraints

핵심 제품 제약사항

- No database
- 데이터베이스 사용 금지
- No authentication
- 인증 기능 도입 금지
- No scraping
- 스크래핑 구현 금지
- No automatic job application
- 자동 지원 기능 구현 금지
- No modification of original uploaded documents
- 업로드 원본 문서 수정 금지
- No fabrication of user experience or credentials
- 사용자 경험, 경력, 자격 정보의 조작 금지
- No frontend exposure of secret keys
- 비밀 키의 프론트엔드 노출 금지

## Safety Rules For AI Features

AI-assisted features must only operate on verified user information. The system must never invent:

AI 기능은 반드시 검증된 사용자 정보만 사용해야 한다. 시스템은 아래 정보를 절대 지어내면 안 된다.

- skills
- 기술
- work history
- 경력 이력
- projects
- 프로젝트
- metrics
- 수치 성과
- education
- 학력
- certifications
- 자격증
- achievements
- 성과

Generated resumes and cover letters must always be traceable back to uploaded source material or explicit user-provided facts.

생성된 이력서와 커버레터는 반드시 업로드된 원문 자료 또는 사용자가 명시적으로 제공한 사실로 추적 가능해야 한다.

## Planned Navigation

예정된 내비게이션 구조

- Jobs
- 지원 이력
- All Jobs
- 전체 지원 목록
- Add Job
- 지원 항목 추가
- Import & Export
- 가져오기 및 내보내기
- Documents
- 문서 관리
- Resumes
- 이력서
- Cover Letters
- 커버레터
- Analytics
- 분석

## Analysis Output Expectations

Job-match analysis should support structured output covering:

job-match 분석은 아래 항목을 포함하는 구조화된 출력을 지원해야 한다.

- overall match
- 전체 적합도
- required skills match
- 필수 기술 적합도
- preferred skills match
- 우대 기술 적합도
- experience level match
- 경력 수준 적합도
- domain match
- 도메인 적합도
- location compatibility
- 근무 지역 적합도
- work authorization compatibility
- 취업 가능 자격 적합도
- hybrid/remote compatibility
- 하이브리드/원격 적합도
- compensation compatibility when available
- 보상 정보가 있을 때의 보상 적합도
- recommendation
- 최종 추천
- strong skills
- 강점 기술
- partial matches
- 부분 일치 항목
- missing skills
- 부족한 기술
- underrepresented owned skills
- 보유했지만 문서에 약하게 드러난 기술
- potential interview gaps
- 예상 면접 보완 포인트

## Proposed Layout

See [DIRECTORY_STRUCTURE.md](/C:/Users/j00ho/OneDrive/Desktop/Baik/Career/JobAppCopilot/DIRECTORY_STRUCTURE.md) for the initial repository structure proposal.

초기 저장소 구조 제안은 [DIRECTORY_STRUCTURE.md](/C:/Users/j00ho/OneDrive/Desktop/Baik/Career/JobAppCopilot/DIRECTORY_STRUCTURE.md)에서 확인할 수 있다.

## Working Agreement

Implementation should follow the rules defined in [AGENTS.md](/C:/Users/j00ho/OneDrive/Desktop/Baik/Career/JobAppCopilot/AGENTS.md) and proceed in small, testable slices rather than large one-shot builds.

구현은 [AGENTS.md](/C:/Users/j00ho/OneDrive/Desktop/Baik/Career/JobAppCopilot/AGENTS.md)의 규칙을 따라야 하며, 한 번에 크게 만들기보다 작고 테스트 가능한 단위로 진행해야 한다.
