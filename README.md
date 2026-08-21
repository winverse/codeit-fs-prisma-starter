# Codeit FS JavaScript Backend Prisma

관계형 데이터베이스를 활용한 자바스크립트 서버 만들기 과정에서 Prisma와
Express로 블로그 API 서버를 완성하는 누적 프로젝트입니다.

처음 내려받은 직후에는 `README.md`만으로 시작하는 학습 상태가 정상이며, 실행
환경을 고정하는 `.nvmrc` 외에는 아직 패키지나 서버, 데이터베이스 연결 코드가
없습니다. 다음 강의부터 이 프로젝트에 `package.json`, 실행 환경 설정,
`src/server.js`, Prisma 스키마를 차례로 만들고 이후 사용자·게시글·댓글 API와
인증 기능을 계속 추가합니다.

강의자료 순서에 따라 같은 프로젝트에서 파일을 누적해 작성합니다. 안내된
파일과 폴더는 직접 만들거나 수정하고, 패키지 설치로 생성되는
`node_modules/`와 Prisma Client 생성물은 직접 편집하지 않습니다.

첫 프로젝트 설정을 마치면 의존성을 설치하고 환경 변수를 준비한 뒤 다음
명령으로 Prisma Client와 개발 서버를 실행합니다.

```bash
npm run prisma:generate
npm run dev
```

터미널에 `[development] Server running at http://localhost:5001`이 표시되고
`http://localhost:5001`에서 `Hello, Prisma!`를 확인하면 첫 설정이 정상입니다.

## 요구 환경

- Node.js 26 이상 (`.nvmrc` 재현 버전: 26.7.0)
- PostgreSQL 18
