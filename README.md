# Express API Study

Express와 TypeScript로 서버 구조를 공부하기 위한 예제 프로젝트입니다.

이 저장소는 다음 내용을 연습하는 데 초점을 둡니다.

- Express 기본 라우팅
- 사용자 CRUD API
- Sequelize와 SQLite 연동
- 서비스 분리 구조
- 날씨 API와 간단한 캐시 처리

## 프로젝트 구조

```text
.
├─ app.ts
├─ server.ts
├─ weather-api.ts
├─ test-db.ts
├─ config/
│  └─ database.ts
├─ models/
│  └─ User.ts
├─ routes/
│  ├─ cacheRoutes.ts
│  ├─ userRoutes.ts
│  └─ weatherRoutes.ts
├─ services/
│  ├─ userService.ts
│  └─ weatherService.ts
└─ server-basic.ts
```

## 파일 역할

- `server.ts`: 사용자 API와 날씨 API를 포함한 메인 서버 시작 파일
- `weather-api.ts`: 날씨 기능만 따로 실행하는 서버 시작 파일
- `app.ts`: Express 앱 생성과 공통 라우터 등록
- `config/database.ts`: Sequelize와 SQLite 연결 설정
- `models/User.ts`: 사용자 모델 정의
- `routes/*.ts`: URL과 HTTP 메서드 처리
- `services/*.ts`: 실제 비즈니스 로직 처리
- `test-db.ts`: DB CRUD 테스트
- `server-basic.ts`: 메모리 기반 CRUD 학습용 예제

## 실행 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

메인 서버 실행:

```bash
npm run dev
```

기본 주소:

- `http://localhost:9999`

### 3. 날씨 전용 서버 실행

```bash
npx ts-node weather-api.ts
```

기본 주소:

- `http://localhost:3004`

### 4. 빌드

```bash
npm run build
```

## 주요 API

### 메인 서버

- `GET /`
- `GET /api`
- `GET /users`
- `GET /users/:id`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`
- `GET /weather`
- `GET /weather/:city`
- `GET /cache`
- `DELETE /cache`

### 날씨 전용 서버

- `GET /`
- `GET /api`
- `GET /weather`
- `GET /weather/:city`
- `GET /cache`
- `DELETE /cache`

## 요청 예시

사용자 생성:

```bash
curl -X POST http://localhost:9999/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Hong Gil Dong\",\"email\":\"hong@example.com\",\"age\":25}"
```

사용자 전체 조회:

```bash
curl http://localhost:9999/users
```

사용자 한 명 조회:

```bash
curl http://localhost:9999/users/1
```

날씨 조회:

```bash
curl http://localhost:9999/weather/seoul
```

캐시 확인:

```bash
curl http://localhost:9999/cache
```

## 공부 포인트

이 프로젝트를 볼 때는 아래 순서로 읽는 게 좋습니다.

1. `server-basic.ts`로 Express CRUD 흐름 이해
2. `server.ts`와 `app.ts`로 서버 진입 구조 이해
3. `routes/`와 `services/` 분리 구조 이해
4. `config/database.ts`와 `models/User.ts`로 DB 연결 이해
5. `weatherService.ts`로 캐시와 서비스 로직 이해

## 깃 저장소 이름 추천

현재 프로젝트 이름은 `express-api-study`로 맞췄습니다.

폴더 이름도 같이 맞추고 싶다면 아래처럼 바꾸는 편이 좋습니다.

- `express-api-study`
- `node-api-study`
- `express-ts-study`

현재 작업 경로 자체를 옮기면 세션에 영향이 있어서, 폴더 이름 변경은 보통 탐색기에서 프로젝트를 닫은 뒤 바꾸는 게 안전합니다.
