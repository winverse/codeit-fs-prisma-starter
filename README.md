# Codeit FS Prisma Starter

관계형 데이터베이스를 활용한 자바스크립트 서버 만들기 과정에서 Prisma와
Express로 블로그 API를 완성하는 교재 프로젝트의 시작본입니다.

이 starter에는 코드 스타일과 경로 별칭뿐 아니라 공통 Express 서버 구조,
`NODE_ENV`·`PORT` 환경 변수 검증, HTTP 예외와 중앙 에러 핸들러, `/api`
라우터가 준비되어 있습니다. 데이터베이스 연결 없이도 첫 서버를 실행할 수
있습니다.

## 시작하기

다음 명령으로 패키지를 설치하고 개발용 환경 변수 파일을 만듭니다.

```bash
npm install
cp env/.env.example env/.env.development
```

생성한 `env/.env.development`에는 첫 실행에 필요한 두 값만 있습니다.

```dotenv
NODE_ENV=development
PORT=5001
```

개발 서버를 실행합니다.

```bash
npm run dev
```

브라우저나 API 클라이언트에서 `GET http://localhost:5001/api`를 요청했을 때
다음 JSON이 응답되면 공통 Express 셸이 정상적으로 실행된 것입니다.

```json
{
  "message": "Hello, Prisma!"
}
```

## 제공 코드와 학생 작업 경계

- 제공 코드: ESLint·Prettier, `jsconfig.json`, Express 시작 파일과 `/api`
  라우터, 환경 변수 검증, HTTP 예외와 중앙 에러 핸들러, 시드 대상 안전 검사
- 학생 작업: 강의 순서에 따라 `DATABASE_URL` 환경 변수, Prisma 스키마와 CLI
  설정, Prisma Client 연결과 실행 스크립트, 모델·관계·마이그레이션, 시드 데이터,
  CRUD와 관계 쿼리, 필터링·정렬·페이지네이션, 인증·인가를 추가합니다. 핵심 API를
  완성한 뒤 심화 단계에서 트랜잭션을 적용합니다.

`scripts/seed-safety.js`의 데이터베이스 대상 검사와 초기화 함수는 안전을 위한
제공 코드입니다. 내용을 삭제하거나 검사 조건을 완화하지 않습니다.

## 요구 환경

- Node.js
- PostgreSQL
