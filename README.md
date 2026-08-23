# Codeit FS Prisma Starter

관계형 데이터베이스를 활용한 자바스크립트 서버 만들기 과정에서 Prisma와
Express로 블로그 API를 완성하는 교재 프로젝트의 시작본입니다.

이 starter에는 수업의 핵심이 아닌 코드 스타일, 경로 별칭, Express 시작 파일과
시드 안전 보조 코드가 준비되어 있습니다. 환경 변수 검증, Prisma 스키마,
Prisma CLI 설정, Prisma Client 연결과 관련 실행 스크립트는 강의 순서대로 직접
작성합니다.

## 시작하기

다음 명령으로 `package.json`에 적힌 패키지를 설치합니다.

```bash
npm install
```

`npm install`은 프로젝트에 필요한 패키지를 내려받아 `node_modules` 폴더에
설치합니다.

`env/.env.example`을 참고하여 Git에 포함되지 않는
`env/.env.development`를 만들고, 삭제해도 되는 로컬 PostgreSQL의
`prisma_blog` 연결 URL을 입력합니다.

기존 `prisma_blog`에 보존할 데이터가 있다면 진행하지 않습니다. 시드 안전
검사는 데이터베이스 이름을 고정하므로, 필요한 데이터를 백업했거나 별도의
로컬 PostgreSQL 인스턴스에 새 `prisma_blog`를 만들 수 있을 때만 사용합니다.

```dotenv
NODE_ENV=development
PORT=5001
DATABASE_URL="postgresql://<username>:<password>@localhost:5432/prisma_blog"
```

패키지 설치가 끝나면 강의자료의 환경 변수와 Prisma 연결 설정 순서부터
진행합니다. `src/config/config.js`를 작성하기 전에는 개발 서버를 실행하지
않습니다.

## 제공 코드와 학생 작업 경계

- 제공 코드: ESLint·Prettier, `jsconfig.json`, Express 시작 파일,
  시드 대상 안전 검사
- 학생 작업: `dotenv-cli` 설치, `src/config/config.js`, `prisma/schema.prisma`,
  `prisma.config.js`, `src/db/prisma.js`, Prisma 실행 스크립트, 모델·관계·
  마이그레이션, 시드 데이터 생성 순서, CRUD와 관계 쿼리, 트랜잭션, 인증·인가

`scripts/seed-safety.js`의 데이터베이스 대상 검사와 초기화 함수는 안전을 위한
제공 코드입니다. 내용을 삭제하거나 검사 조건을 완화하지 않습니다.

## 요구 환경

- Node.js
- PostgreSQL
