# MySQL 설정 가이드

## Windows 환경

### 방법 1: XAMPP 사용 (권장)

1. **XAMPP 다운로드**
    - https://www.apachefriends.org/download.html
    - Windows 버전 설치

2. **MySQL 시작**
    - XAMPP Control Panel 실행
    - MySQL 옆의 "Start" 클릭
    - Status가 "Running" (초록색)이 되면 성공

3. **데이터베이스 생성**

    ```bash
    # MySQL 명령어 실행
    mysql -u root
    mysql> CREATE DATABASE node_server_study;
    mysql> EXIT;
    ```

4. **연결 확인**
    - 터미널에서: `mysql -u root`
    - mysql> 프롬프트 나오면 연결 성공

### 방법 2: Docker 사용 (더 간단)

```bash
# MySQL 컨테이너 실행
docker run -d \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=password \
  -e MYSQL_DATABASE=node_server_study \
  --name mysql-server \
  mysql:latest

# 실행 확인
docker ps

# MySQL 접속
mysql -h localhost -u root -ppassword

# 나중에 중지하려면
docker stop mysql-server
docker rm mysql-server
```

## 서버 실행

```bash
# 개발 모드 (자동 재시작)
npm run dev

# 또는 빌드 후 실행
npm run build
npm start
```

## 문제 해결

**"MySQL 연결 실패" 에러:**

- MySQL이 실행 중인지 확인 (포트 3306)
- 비밀번호가 맞는지 확인 (기본값: "password")
- `mysql -u root -ppassword` 로 직접 테스트

**"테이블이 없다" 에러:**

- 데이터베이스가 생성되었는지 확인
- `SHOW DATABASES;` 로 확인
