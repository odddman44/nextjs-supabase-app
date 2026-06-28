# Next.js + Supabase 스타터킷

Next.js 16 App Router + Supabase 기반 풀스택 스타터킷입니다.
인증, 데이터베이스, UI가 미리 설정되어 있어 바로 기능 개발을 시작할 수 있습니다.

<br />

## 포함된 것

- **인증** — 이메일/비밀번호 + Google OAuth, 회원가입 · 로그인 · 비밀번호 찾기/변경 플로우 완성
- **데이터베이스** — Supabase PostgreSQL + `profiles` 테이블 + RLS (가입 시 자동 생성)
- **UI** — shadcn/ui (new-york) + Tailwind CSS + 다크모드
- **개발 도구** — ESLint · Prettier · Husky (pre-commit/pre-push) · GitHub Actions CI
- **가이드** — `docs/guides/`에 아키텍처 설명 문서 6개

## 기술 스택

| 항목         | 버전                 |
| ------------ | -------------------- |
| Next.js      | 16.x (App Router)    |
| React        | 19.x                 |
| TypeScript   | 5.x                  |
| Supabase     | @supabase/ssr 0.12.x |
| Tailwind CSS | 3.4.x                |
| shadcn/ui    | new-york 스타일      |

## 새 프로젝트 세팅

이 저장소를 기반으로 새 프로젝트를 시작하는 방법은 아래 가이드를 참고하세요.

→ **[새 프로젝트 세팅 가이드](docs/guides/new-project-setup.md)**

## 로컬 실행

```bash
# 1. 저장소 클론 후 의존성 설치
npm install

# 2. 환경 변수 설정
cp .env.example .env.local
# .env.local에 Supabase URL과 Key 입력

# 3. 개발 서버 실행
npm run dev
```

[localhost:3000](http://localhost:3000)에서 앱이 실행됩니다.

## 개발 명령어

```bash
npm run dev           # 개발 서버 (Turbopack)
npm run build         # 프로덕션 빌드
npm run lint          # ESLint
npm run typecheck     # 타입 체크
npm run format        # Prettier 포맷 적용
npm run format:check  # Prettier 포맷 검사 (CI용)
```

## 프로젝트 구조

```
├── app/
│   ├── auth/           # 인증 관련 페이지 및 라우트 핸들러
│   ├── protected/      # 로그인 필요 페이지
│   └── page.tsx        # 홈페이지
├── components/
│   ├── ui/             # shadcn/ui 컴포넌트
│   └── ...             # 공통 컴포넌트
├── lib/
│   └── supabase/       # Supabase 클라이언트 (browser / server / proxy)
├── supabase/
│   └── migrations/     # DB 마이그레이션
├── docs/guides/        # 개발 가이드 문서
└── proxy.ts            # 인증 미들웨어 (Next.js 16)
```

## 가이드 문서

| 문서                                                 | 내용                                     |
| ---------------------------------------------------- | ---------------------------------------- |
| [새 프로젝트 세팅](docs/guides/new-project-setup.md) | 이 저장소 기반으로 새 프로젝트 시작하기  |
| [프로젝트 구조](docs/guides/project-structure.md)    | 폴더 구조, 네이밍, 경로 별칭             |
| [컴포넌트 패턴](docs/guides/component-patterns.md)   | Server/Client Component 경계, props 설계 |
| [Next.js 16](docs/guides/nextjs-16.md)               | App Router, Cache Components, proxy.ts   |
| [스타일링](docs/guides/styling-guide.md)             | Tailwind, shadcn 스타일링 규칙           |
| [폼 (RHF+Zod)](docs/guides/forms-react-hook-form.md) | react-hook-form + Zod 패턴 가이드        |
