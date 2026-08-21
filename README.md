# Codeit FS Prisma Starter

관계형 데이터베이스를 활용한 자바스크립트 서버 만들기 과정에서 Prisma와
Express로 블로그 API를 완성하는 누적 프로젝트의 시작본입니다.

이 starter에는 수업의 핵심이 아닌 코드 스타일, 경로 별칭, 환경 변수 검증,
Express 시작 파일, Prisma Client 연결과 시드 안전 보조 코드가 준비되어
있습니다. 학생은 이 설정을 다시 작성하지 않고 `prisma/schema.prisma`의 모델과
이후 Repository·Router·인증 코드를 강의 순서대로 추가합니다.

## 시작하기

Node.js 26에서 의존성을 설치합니다.

```bash
npm ci
```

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

Prisma Client를 생성하고 서버를 실행합니다.

```bash
npm run prisma:generate
npm run dev
```

터미널에 `[development] Server running at http://localhost:5001`이 표시되고
해당 주소에서 `Hello, Prisma!`를 확인하면 시작 상태가 정상입니다.

## 제공 코드와 학생 작업 경계

- 제공 코드: ESLint·Prettier, `jsconfig.json`, 환경 변수 검증,
  `prisma.config.js`, Prisma Client와 Express 기본 연결, 시드 대상 안전 검사
- 학생 작업: Prisma 모델·관계·migration, 시드 데이터 생성 순서, CRUD와 관계
  쿼리, 트랜잭션, 인증·인가

`scripts/seed-safety.js`의 데이터베이스 대상 검사와 초기화 함수는 안전을 위한
제공 코드입니다. 내용을 삭제하거나 검사 조건을 완화하지 않습니다.

## 요구 환경

- Node.js 26.x
- PostgreSQL 18
