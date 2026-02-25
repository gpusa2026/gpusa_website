# VS Code + ChatGPT Codex + Cloudflare 배포 가이드
**날짜**: 2026-02-25  
**프로젝트**: Good People International USA Website  
**버전**: v2.9.3

---

## ✅ 네, 가능합니다!

VS Code에서 이 소스를 가져가서 수정하고 Cloudflare Pages에 배포하는 것이 완전히 가능합니다.

---

## 📋 준비물

### 1. **필요한 도구**:
- ✅ VS Code (Visual Studio Code)
- ✅ Git (버전 관리)
- ✅ GitHub 계정 (무료)
- ✅ Cloudflare 계정 (무료)
- ✅ ChatGPT Plus (Codex 사용 위해)

### 2. **VS Code 확장 프로그램** (권장):
- **GitHub Copilot** (AI 코딩 지원)
- **Live Server** (로컬 테스트용)
- **Prettier** (코드 포맷팅)
- **ESLint** (JavaScript 린팅)

---

## 🚀 단계별 가이드

### **STEP 1: 소스 코드 다운로드**

#### 방법 A: 직접 다운로드 (권장)
1. 현재 세션에서 모든 파일을 ZIP으로 다운로드
2. 로컬에 압축 해제

#### 방법 B: 개별 파일 복사
주요 파일들을 하나씩 복사:
```
필수 파일:
- index.html
- about.html
- programs.html
- stories.html
- contact.html
- donate.html
- greeting.html
- our-history.html
- what-we-believe.html
- where-we-work.html
- financial-accountability.html
- program-*.html (7개)

필수 폴더:
- css/
- js/
- images/
- videos/ (있다면)
```

---

### **STEP 2: VS Code에서 프로젝트 열기**

```bash
# 1. 터미널에서 프로젝트 폴더로 이동
cd /path/to/goodpeople-usa

# 2. VS Code 열기
code .

# 또는 VS Code에서:
# File > Open Folder > 프로젝트 폴더 선택
```

#### 프로젝트 구조 확인:
```
goodpeople-usa/
├── index.html
├── about.html
├── programs.html
├── stories.html
├── contact.html
├── donate.html
├── greeting.html
├── our-history.html
├── what-we-believe.html
├── where-we-work.html
├── financial-accountability.html
├── program-education.html
├── program-healthcare.html
├── program-wash.html
├── program-community-development.html
├── program-emergency-relief.html
├── program-dprk.html
├── program-domestic.html
├── donate-one-time.html
├── donate-recurring.html
├── css/
│   ├── style.css
│   └── lang-dropdown-fix.css
├── js/
│   ├── i18n.js
│   └── main.js
├── images/
│   └── (모든 이미지 파일들)
├── README.md
└── .gitignore (생성 필요)
```

---

### **STEP 3: 로컬에서 테스트**

#### 방법 A: Live Server 사용 (권장)
1. VS Code에서 **Live Server** 확장 설치
2. `index.html` 우클릭 → "Open with Live Server"
3. 브라우저에서 `http://localhost:5500` 자동 열림
4. 파일 수정 시 자동으로 새로고침

#### 방법 B: Python 서버 사용
```bash
# Python 3가 설치되어 있다면
python -m http.server 8000

# 브라우저에서 접속
# http://localhost:8000
```

#### 테스트 체크리스트:
- ✅ 모든 페이지가 정상적으로 로드되는가?
- ✅ 이미지가 제대로 표시되는가?
- ✅ 언어 전환이 작동하는가? (EN ↔ KO)
- ✅ 네비게이션 메뉴가 작동하는가?
- ✅ 모바일 반응형이 정상인가?

---

### **STEP 4: Git 저장소 초기화**

```bash
# 1. Git 초기화
git init

# 2. .gitignore 파일 생성
cat > .gitignore << 'EOF'
# OS Files
.DS_Store
Thumbs.db

# Editor
.vscode/
.idea/
*.swp
*.swo

# Backup files
*.backup
*.backup-*
*.bak

# Logs
*.log

# Temporary files
*.tmp
.cache/

# Node modules (if you add any build tools later)
node_modules/
EOF

# 3. 첫 번째 커밋
git add .
git commit -m "Initial commit - Good People International USA v2.9.3"
```

---

### **STEP 5: GitHub에 푸시**

#### A. GitHub 저장소 생성:
1. https://github.com 접속 → 로그인
2. 우측 상단 **"+"** → **"New repository"**
3. 저장소 설정:
   - **Repository name**: `goodpeople-usa` (또는 원하는 이름)
   - **Description**: "Good People International USA Official Website"
   - **Visibility**: Public (또는 Private)
   - ❌ **Initialize with README**: 체크 해제 (이미 있음)
4. **"Create repository"** 클릭

#### B. 로컬 저장소와 연결:
```bash
# 1. GitHub 저장소 URL 복사 (예: https://github.com/username/goodpeople-usa.git)

# 2. 원격 저장소 추가
git remote add origin https://github.com/username/goodpeople-usa.git

# 3. 푸시
git branch -M main
git push -u origin main
```

---

### **STEP 6: Cloudflare Pages 배포**

#### A. Cloudflare 계정 설정:
1. https://dash.cloudflare.com 접속
2. 계정 생성 또는 로그인 (무료)
3. 좌측 메뉴에서 **"Workers & Pages"** 클릭
4. **"Create application"** → **"Pages"** 탭 → **"Connect to Git"** 클릭

#### B. GitHub 연동:
1. **"Connect GitHub"** 클릭
2. GitHub 인증 (Cloudflare에 권한 부여)
3. 저장소 선택: `goodpeople-usa` 선택
4. **"Begin setup"** 클릭

#### C. 빌드 설정:
```
Project name: goodpeople-usa (또는 원하는 이름)
Production branch: main
Build settings:
  Framework preset: None (정적 사이트)
  Build command: (비워둠)
  Build output directory: / (루트 디렉토리)
```

5. **"Save and Deploy"** 클릭

#### D. 배포 완료:
- 첫 배포는 1-3분 소요
- 배포 완료 후 URL 제공:
  - 예: `https://goodpeople-usa.pages.dev`
  - 또는 커스텀 도메인 설정 가능

---

### **STEP 7: 커스텀 도메인 설정** (선택 사항)

#### A. 도메인이 Cloudflare에 있는 경우:
1. Cloudflare Pages 프로젝트 → **"Custom domains"** 탭
2. **"Set up a custom domain"** 클릭
3. 도메인 입력: `goodpeopleusa.org`
4. DNS 레코드 자동 생성 (CNAME)
5. 5-10분 후 적용 완료

#### B. 도메인이 다른 곳에 있는 경우:
1. 도메인 제공업체 DNS 설정으로 이동
2. CNAME 레코드 추가:
   ```
   Name: @
   Type: CNAME
   Value: goodpeople-usa.pages.dev
   ```
3. 또는 A 레코드:
   ```
   Name: @
   Type: A
   Value: (Cloudflare에서 제공하는 IP)
   ```

---

## 🔄 수정 후 배포 워크플로우

### 로컬에서 수정 → 배포까지:

```bash
# 1. VS Code에서 파일 수정
# (예: index.html 수정)

# 2. Live Server로 로컬 테스트
# (브라우저에서 확인)

# 3. Git 커밋
git add .
git commit -m "Update: 홈페이지 Hero 섹션 수정"

# 4. GitHub에 푸시
git push origin main

# 5. Cloudflare가 자동으로 감지 및 배포 (1-2분)
# 배포 완료 후 사이트 자동 업데이트
```

---

## 💡 ChatGPT Codex 활용 팁

### VS Code에서 ChatGPT 사용:

#### 1. **GitHub Copilot** (권장):
- ChatGPT와 유사한 AI 코딩 지원
- VS Code 확장으로 설치
- 실시간 코드 제안 및 자동완성

#### 2. **ChatGPT Desktop/Web**:
- 브라우저나 앱에서 ChatGPT 열기
- 질문 예시:
  ```
  "이 HTML 코드의 Hero 섹션 배경색을 파란색으로 변경하는 CSS 코드 알려줘"
  
  "한국어 번역 키를 i18n.js에 추가하는 방법 알려줘"
  
  "Footer에 새로운 소셜 미디어 아이콘 추가하는 HTML 코드 알려줘"
  ```

#### 3. **작업 흐름**:
```
1. VS Code에서 수정할 파일 열기
2. ChatGPT에게 수정 방법 질문
3. ChatGPT 답변 받기
4. VS Code에 코드 붙여넣기
5. Live Server로 테스트
6. 만족하면 Git 커밋 및 푸시
```

---

## 🎨 주요 수정 방법 예시

### 1. **Hero 섹션 배경 이미지 변경**:
```html
<!-- index.html -->
<section class="hero" style="background-image: url('images/new-hero.jpg');">
```

### 2. **번역 키 추가**:
```javascript
// js/i18n.js
const translations = {
    en: {
        "new.section.title": "New Section Title"
    },
    ko: {
        "new.section.title": "새로운 섹션 제목"
    }
};
```

```html
<!-- HTML -->
<h2 data-i18n="new.section.title">New Section Title</h2>
```

### 3. **새로운 프로그램 추가**:
```html
<!-- programs.html -->
<div class="program-card">
    <h3 data-i18n="program.new.title">New Program</h3>
    <p data-i18n="program.new.desc">Description...</p>
</div>
```

---

## 🔧 트러블슈팅

### 문제 1: "이미지가 로드되지 않음"
**원인**: 경로 문제  
**해결**:
```html
<!-- 절대 경로 대신 상대 경로 사용 -->
❌ <img src="/images/logo.png">
✅ <img src="images/logo.png">
```

### 문제 2: "한국어 번역이 표시되지 않음"
**원인**: 캐시 문제  
**해결**:
```bash
# 1. 브라우저 캐시 클리어 (Ctrl+Shift+Delete)
# 2. i18n.js 버전 업데이트
<script src="js/i18n.js?v=2.9.4" defer></script>
```

### 문제 3: "Cloudflare 배포 실패"
**원인**: 빌드 설정 오류  
**해결**:
1. Cloudflare Pages → 프로젝트 → Settings
2. Build settings 확인:
   - Framework preset: **None**
   - Build command: **(비워둠)**
   - Build output directory: **/**

### 문제 4: "Git 푸시 오류"
**원인**: 인증 문제  
**해결**:
```bash
# GitHub Personal Access Token 사용
# Settings > Developer settings > Personal access tokens
# 토큰 생성 후 비밀번호 대신 사용
```

---

## 📊 Cloudflare Pages 장점

### 무료 플랜 포함:
- ✅ **무제한 대역폭**
- ✅ **무제한 요청**
- ✅ **500 빌드/월**
- ✅ **자동 HTTPS** (SSL 인증서)
- ✅ **글로벌 CDN** (275+ 도시)
- ✅ **Git 자동 배포**
- ✅ **Preview 배포** (PR마다)
- ✅ **커스텀 도메인** (무제한)

### 성능:
- ⚡ **빠른 로딩**: CDN으로 전 세계 빠른 속도
- 🔒 **보안**: 자동 HTTPS, DDoS 방어
- 📈 **확장성**: 트래픽 급증에도 안정적

---

## 🎯 추천 워크플로우

### **일상적인 작업**:
```
1. VS Code 열기
   ↓
2. 파일 수정 (HTML/CSS/JS)
   ↓
3. Live Server로 로컬 테스트
   ↓
4. ChatGPT에게 코드 리뷰 요청 (선택)
   ↓
5. Git 커밋 및 푸시
   ↓
6. Cloudflare 자동 배포 (1-2분)
   ↓
7. 실제 사이트 확인
```

### **큰 변경 작업**:
```
1. 새 브랜치 생성
   git checkout -b feature/new-page
   ↓
2. 변경 작업 + 테스트
   ↓
3. 커밋 및 푸시
   git push origin feature/new-page
   ↓
4. GitHub에서 Pull Request 생성
   ↓
5. Cloudflare Preview URL 확인
   ↓
6. 문제없으면 main 브랜치에 병합
   ↓
7. 자동으로 프로덕션 배포
```

---

## 📚 유용한 리소스

### 공식 문서:
- **Cloudflare Pages**: https://developers.cloudflare.com/pages/
- **VS Code**: https://code.visualstudio.com/docs
- **Git**: https://git-scm.com/doc
- **GitHub**: https://docs.github.com

### 학습 자료:
- **HTML/CSS**: https://www.w3schools.com
- **JavaScript**: https://developer.mozilla.org
- **Git 튜토리얼**: https://learngitbranching.js.org

---

## ✅ 체크리스트

배포 전 확인사항:

### 로컬 테스트:
- [ ] 모든 페이지 로딩 확인
- [ ] 이미지 표시 확인
- [ ] 언어 전환 작동 확인 (EN ↔ KO)
- [ ] 네비게이션 메뉴 작동 확인
- [ ] 모바일 반응형 확인 (F12 → 모바일 뷰)
- [ ] 브라우저 콘솔 에러 없음

### Git/GitHub:
- [ ] .gitignore 파일 생성
- [ ] 첫 커밋 완료
- [ ] GitHub 저장소 생성
- [ ] 원격 저장소 연결
- [ ] 푸시 성공

### Cloudflare Pages:
- [ ] 계정 생성
- [ ] GitHub 연동
- [ ] 프로젝트 생성
- [ ] 첫 배포 성공
- [ ] URL 접속 확인
- [ ] HTTPS 작동 확인

---

## 🎉 완료!

이제 VS Code에서 수정하고 Cloudflare Pages에 배포할 준비가 완료되었습니다!

### 요약:
1. ✅ 소스 다운로드 → VS Code 열기
2. ✅ Live Server로 로컬 테스트
3. ✅ Git 초기화 → GitHub 푸시
4. ✅ Cloudflare Pages 연동 → 자동 배포
5. ✅ 수정 → 커밋 → 푸시 → 자동 배포 (반복)

### 추가 질문이 있다면:
- ChatGPT에게 물어보세요
- Cloudflare 커뮤니티: https://community.cloudflare.com
- GitHub 이슈: 저장소에서 질문 가능

---

**작성일**: 2026-02-25  
**버전**: v2.9.3  
**상태**: ✅ 배포 준비 완료

행운을 빕니다! 🚀
