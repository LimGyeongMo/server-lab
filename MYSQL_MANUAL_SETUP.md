# MySQL 직접 설치 가이드

## 📥 1단계: MySQL Installer 다운로드

1. 브라우저에서 https://dev.mysql.com/downloads/installer/ 열기
2. **"MySQL Installer for Windows"** 클릭
3. **"Download"** 버튼 클릭 (로그인 필요 없음)
4. `mysql-installer-web-community-8.0.xx.msi` 파일 다운로드

## ⚙️ 2단계: MySQL 설치

1. 다운로드한 `.msi` 파일 실행 (관리자 권한으로)
2. **"Developer Default"** 선택 (권장)
3. **MySQL Server 8.0.x** 선택
4. **MySQL Workbench** 선택 (선택사항, GUI 도구)
5. 설치 진행

## 🔧 3단계: MySQL 설정

1. 설치 완료 후 **"Configure MySQL Server"** 실행
2. **Development Computer** 선택
3. **Standalone MySQL Server** 선택
4. **TCP/IP**, 포트 **3306** 유지
5. **Use Strong Password Encryption** 선택
6. **root 비밀번호 설정**: `password` (또는 원하는 비밀번호)
7. **Windows Service**로 등록 체크

## 🌍 4단계: 환경 변수 설정

1. Windows 검색 → "환경 변수" 입력
2. **"환경 변수"** 클릭
3. **시스템 변수** → **Path** → **편집**
4. **새로 만들기** → `C:\Program Files\MySQL\MySQL Server 8.0\bin` 추가

## ✅ 5단계: 설치 확인

```bash
# 명령 프롬프트에서
mysql --version
# MySQL Server 8.0.xx가 표시되어야 함

# MySQL 접속
mysql -u root -p
# 비밀번호 입력: password
mysql> SHOW DATABASES;
mysql> EXIT;
```

## 🚀 6단계: Node.js 프로젝트 연결

설치 완료 후 프로젝트에서:

```bash
npm uninstall sqlite3 @types/sqlite3
npm install mysql2 --save
```

그리고 `server.ts`에서 SQLite → MySQL로 변경:

```typescript
const sequelize = new Sequelize("node_server_study", "root", "password", {
    host: "localhost",
    dialect: "mysql",
    port: 3306,
});
```

## 🔍 설치 중 문제 해결

- **포트 3306 사용 중**: 다른 프로그램이 MySQL 포트 사용 → 설치 시 포트 변경
- **권한 오류**: 관리자 권한으로 설치
- **환경 변수 적용 안 됨**: 명령 프롬프트 재시작

## 📚 학습 포인트

- **MySQL 아키텍처**: Server, Client, Storage Engine
- **설정 파일**: `my.ini` (C:\ProgramData\MySQL\MySQL Server 8.0)
- **서비스 관리**: Windows 서비스에서 MySQL 시작/중지
- **보안**: root 사용자, 권한 시스템
