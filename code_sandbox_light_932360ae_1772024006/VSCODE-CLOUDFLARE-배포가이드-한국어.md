# VS Code + Cloudflare 배포 가이드 (한국어)
**날짜**: 2026-02-25  
**프로젝트**: Good People International USA 웹사이트  
**버전**: v2.9.3

---

## ✅ 네, 완전히 가능합니다!

VS Code에서 소스를 가져가서 수정하고 Cloudflare Pages에 배포하는 것이 100% 가능합니다.

---

## 🎯 전체 과정 요약

```
1. 소스 다운로드
   ↓
2. VS Code에서 열기
   ↓
3. 로컬에서 테스트 (Live Server)
   ↓
4. Git으로 버전 관리
   ↓
5. GitHub에 업로드
   ↓
6. Cloudflare Pages 연동
   ↓
7. 자동 배포 완료! ✅
```

**소요 시간**: 약 30-60분 (처음 설정)  
**이후 수정**: 5-10분 (수정 → 배포)

---

## 📋 준비물

### 1. 필요한 프로그램:
- ✅ **VS Code** (무료) - https://code.visualstudio.com
- ✅ **Git** (무료) - https://git-scm.com
- ✅ **웹 브라우저** (Chrome, Edge 등)

### 2. 필요한 계정:
- ✅ **GitHub** (무료) - https://github.com
- ✅ **Cloudflare** (무료) - https://cloudflare.com
- ✅ **ChatGPT Plus** (선택, 코딩 지원용)

### 3. VS Code 확장 프로그램 (설치 추천):
VS Code 좌측 Extensions(확장) 아이콘 클릭 후 검색:
- ✅ **Live Server** - 로컬 테스트용
- ✅ **Prettier** - 코드 자동 정리
- ✅ **GitHub Copilot** (선택) - AI 코딩 지원

---

## 🚀 단계별 가이드

### **STEP 1: 소스 코드 다운로드** ⬇️

#### 방법 1: 전체 다운로드 (권장)
1. 현재 Publish 탭에서 "Export Project" 또는 "Download"
2. ZIP 파일로 다운로드
3. 원하는 폴더에 압축 해제
   - 예: `C:\Users\YourName\goodpeople-usa`

#### 방법 2: 개별 복사
주요 파일들을 하나씩 다운로드:

**필수 HTML 파일**:
- `index.html` (홈페이지)
- `about.html`, `programs.html`, `stories.html`, `contact.html`, `donate.html`
- `greeting.html`, `our-history.html`, `what-we-believe.html`
- `where-we-work.html`, `financial-accountability.html`
- 프로그램 페이지 7개 (`program-*.html`)

**필수 폴더**:
- `css/` (스타일 파일)
- `js/` (JavaScript 파일)
- `images/` (이미지 파일)

---

### **STEP 2: VS Code에서 프로젝트 열기** 📂

#### 방법 A: VS Code에서 직접 열기
1. VS Code 실행
2. **File** → **Open Folder** 클릭
3. 프로젝트 폴더 선택 (예: `goodpeople-usa`)
4. **"Select Folder"** 클릭

#### 방법 B: 탐색기에서 열기
1. 프로젝트 폴더를 탐색기에서 열기
2. 폴더에서 우클릭 → **"Open with Code"** 선택

#### 확인사항:
VS Code 좌측 Explorer(탐색기)에서 파일 구조 확인:
```
goodpeople-usa/
├── index.html
├── about.html
├── programs.html
├── css/
│   ├── style.css
│   └── lang-dropdown-fix.css
├── js/
│   ├── i18n.js
│   └── main.js
└── images/
    └── (이미지 파일들)
```

---

### **STEP 3: 로컬에서 테스트하기** 🧪

#### Live Server 사용 (가장 쉬운 방법):

1. **Live Server 확장 설치**:
   - VS Code 좌측 **Extensions** 아이콘 클릭
   - 검색창에 "Live Server" 입력
   - **"Live Server" by Ritwick Dey** 설치

2. **서버 실행**:
   - `index.html` 파일 우클릭
   - **"Open with Live Server"** 선택
   - 자동으로 브라우저가 열림 (`http://localhost:5500`)

3. **실시간 미리보기**:
   - 파일을 수정하면 브라우저가 자동으로 새로고침됨
   - 저장만 하면 즉시 결과 확인 가능

#### 테스트 체크리스트:
- [ ] 홈페이지가 정상적으로 로드되는가?
- [ ] 모든 이미지가 표시되는가?
- [ ] 언어 전환(EN ↔ KO)이 작동하는가?
- [ ] 네비게이션 메뉴가 작동하는가?
- [ ] 모바일 화면도 정상인가? (F12 → 모바일 뷰)

---

### **STEP 4: Git으로 버전 관리 시작** 📝

#### A. Git 설치 확인:
터미널(Terminal)에서 확인:
```bash
git --version
# 출력 예: git version 2.40.0
```

만약 설치되지 않았다면:
- https://git-scm.com 에서 다운로드 및 설치

#### B. Git 초기화:
VS Code 터미널(Terminal)을 열고:
```bash
# VS Code에서 터미널 열기: Ctrl + ` (백틱)

# 1. Git 초기화
git init

# 2. 사용자 정보 설정 (처음 한 번만)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

#### C. .gitignore 파일 생성:
VS Code에서 새 파일 생성 → `.gitignore` 이름으로 저장:
```
# OS 파일
.DS_Store
Thumbs.db
desktop.ini

# 에디터
.vscode/
.idea/
*.swp

# 백업 파일
*.backup
*.backup-*
*.bak

# 로그
*.log

# 임시 파일
*.tmp
.cache/
```

#### D. 첫 커밋:
```bash
# 모든 파일 추가
git add .

# 커밋
git commit -m "Initial commit: Good People USA v2.9.3"
```

---

### **STEP 5: GitHub에 업로드** 📤

#### A. GitHub 저장소 만들기:

1. **GitHub 접속**: https://github.com
2. **로그인** (계정 없으면 회원가입)
3. 우측 상단 **"+"** 버튼 → **"New repository"** 클릭
4. **저장소 설정**:
   ```
   Repository name: goodpeople-usa
   Description: Good People International USA Official Website
   Visibility: Public (또는 Private)
   
   ❌ Initialize this repository with:
      - README 체크 해제 (이미 있음)
      - .gitignore 체크 해제 (이미 있음)
      - license 체크 해제
   ```
5. **"Create repository"** 클릭

#### B. GitHub에 연결:

GitHub에서 제공하는 명령어 복사 (또는 아래 사용):
```bash
# 1. 원격 저장소 추가 (YOUR_USERNAME을 본인 것으로 변경)
git remote add origin https://github.com/YOUR_USERNAME/goodpeople-usa.git

# 2. 브랜치 이름을 main으로 변경
git branch -M main

# 3. GitHub에 푸시 (업로드)
git push -u origin main
```

#### C. 인증:
- **GitHub 계정 로그인** 창이 나타나면 로그인
- 또는 **Personal Access Token** 입력 요청 시:
  1. GitHub → Settings → Developer settings → Personal access tokens
  2. "Generate new token" → 권한 선택 (repo 전체)
  3. 생성된 토큰을 비밀번호 대신 입력

---

### **STEP 6: Cloudflare Pages 배포** ☁️

#### A. Cloudflare 계정 만들기:

1. **Cloudflare 접속**: https://dash.cloudflare.com
2. **회원가입** (무료 계정)
3. 이메일 인증 완료

#### B. Pages 프로젝트 생성:

1. Cloudflare 대시보드 좌측 메뉴에서 **"Workers & Pages"** 클릭
2. **"Create application"** 버튼 클릭
3. **"Pages"** 탭 선택
4. **"Connect to Git"** 버튼 클릭

#### C. GitHub 연동:

1. **"Connect GitHub"** 클릭
2. GitHub 인증 창이 나타남 → **"Authorize Cloudflare Pages"** 클릭
3. 저장소 접근 권한 부여:
   - **"Only select repositories"** 선택
   - `goodpeople-usa` 저장소 선택
   - **"Install & Authorize"** 클릭

#### D. 빌드 설정:

```
Project name: goodpeople-usa
Production branch: main

Build settings:
┌─────────────────────────────────────┐
│ Framework preset: None              │ ← 선택
│ Build command: (비워둠)              │
│ Build output directory: /           │ ← 루트 디렉토리
└─────────────────────────────────────┘
```

#### E. 환경 변수:
없음 (정적 사이트이므로 필요 없음)

#### F. 배포 시작:
**"Save and Deploy"** 버튼 클릭!

#### G. 배포 완료:
- ⏳ 첫 배포: 약 1-3분 소요
- ✅ 완료되면 URL 제공:
  - 예: `https://goodpeople-usa.pages.dev`
  - 또는 `https://goodpeople-usa-abc.pages.dev`

---

### **STEP 7: 배포된 사이트 확인** ✅

1. Cloudflare가 제공한 URL 클릭
2. 웹사이트가 정상적으로 표시되는지 확인
3. 모든 페이지 테스트:
   - [ ] 홈페이지
   - [ ] About 페이지들
   - [ ] Programs 페이지들
   - [ ] Stories 페이지
   - [ ] Contact 페이지
   - [ ] Donate 페이지
4. 언어 전환 테스트 (EN ↔ KO)
5. 모바일에서도 확인

---

## 🔄 수정 후 배포 과정

### 일상적인 작업 흐름:

```bash
# 1. VS Code에서 파일 수정
#    예: index.html의 텍스트 수정

# 2. Live Server로 로컬 테스트
#    브라우저에서 확인

# 3. 만족하면 Git에 커밋
git add .
git commit -m "Update: 홈페이지 Hero 섹션 텍스트 수정"

# 4. GitHub에 푸시
git push origin main

# 5. Cloudflare가 자동으로 감지하고 배포 시작
#    (약 1-2분 소요)

# 6. 배포 완료 알림
#    사이트가 자동으로 업데이트됨!
```

**정말 간단합니다!** 💪

---

## 🎨 실전 예제: 홈페이지 수정하기

### 예제 1: Hero 섹션 제목 변경

#### 1단계: 파일 열기
- VS Code에서 `index.html` 열기
- `Ctrl+F`로 "Good People Make the Good World" 검색

#### 2단계: 수정
```html
<!-- 변경 전 -->
<h1 class="hero-title" data-i18n="hero.title1">Good People Make the Good World</h1>

<!-- 변경 후 -->
<h1 class="hero-title" data-i18n="hero.title1">Together We Build a Better World</h1>
```

#### 3단계: 한국어 번역도 수정
- `js/i18n.js` 파일 열기
- 해당 키 검색:
```javascript
// 변경 전
"hero.title1": "Good People Make the Good World"

// 변경 후
"hero.title1": "Together We Build a Better World"

// 한국어도 수정
"hero.title1": "함께 더 나은 세상을 만듭니다"
```

#### 4단계: 테스트 및 배포
```bash
# 로컬 테스트 (Live Server)
# 브라우저에서 확인

# Git 커밋
git add .
git commit -m "Update hero title"
git push origin main

# 1-2분 후 실제 사이트에 반영!
```

---

### 예제 2: 새로운 프로그램 카드 추가

#### 1단계: programs.html 열기

#### 2단계: 기존 카드 복사 후 수정
```html
<div class="program-card">
    <div class="program-icon">
        <i class="fas fa-heart"></i>
    </div>
    <h3 data-i18n="program.newprogram.title">New Program</h3>
    <p data-i18n="program.newprogram.desc">
        This is a new program description.
    </p>
    <a href="program-newprogram.html" class="btn btn-primary">
        <span data-i18n="common.learnMore">Learn More</span>
    </a>
</div>
```

#### 3단계: 번역 추가 (i18n.js)
```javascript
// 영어
"program.newprogram.title": "New Program",
"program.newprogram.desc": "This is a new program description.",

// 한국어
"program.newprogram.title": "새로운 프로그램",
"program.newprogram.desc": "새로운 프로그램 설명입니다.",
```

#### 4단계: 배포
```bash
git add .
git commit -m "Add new program card"
git push origin main
```

---

## 💡 ChatGPT 활용 방법

### VS Code + ChatGPT 조합:

#### 방법 1: 브라우저 ChatGPT 사용
```
1. VS Code에서 코드 복사
2. ChatGPT에 붙여넣기
3. 질문:
   "이 HTML 코드에서 배경색을 파란색으로 변경하는 방법 알려줘"
   "이 CSS 코드를 반응형으로 만들어줘"
   "이 JavaScript 함수에 버그가 있는지 확인해줘"
4. ChatGPT 답변 받기
5. VS Code에 적용
```

#### 방법 2: GitHub Copilot 사용 (추천)
```
1. VS Code에서 GitHub Copilot 확장 설치
2. 코딩 중에 자동 제안 받기
3. Tab 키로 제안 수락
4. 주석으로 원하는 기능 설명하면 자동 생성
```

#### 실전 예시:
```javascript
// 주석으로 설명만 적으면
// Copilot이 자동으로 코드 생성

// Function to toggle mobile menu
// [Tab 키를 누르면 Copilot이 자동 완성]
function toggleMobileMenu() {
    const nav = document.querySelector('.nav-menu');
    nav.classList.toggle('active');
}
```

---

## 🎯 커스텀 도메인 연결 (선택)

원하는 도메인(예: goodpeopleusa.org)으로 연결하기:

### STEP 1: Cloudflare Pages에서 도메인 추가

1. Cloudflare Pages 프로젝트 → **"Custom domains"** 탭
2. **"Set up a custom domain"** 클릭
3. 도메인 입력: `goodpeopleusa.org`
4. **"Continue"** 클릭

### STEP 2: DNS 설정

#### 도메인이 Cloudflare에 있는 경우:
- 자동으로 DNS 레코드 생성됨 ✅
- 5-10분 후 적용 완료

#### 도메인이 다른 곳에 있는 경우:
1. 도메인 제공업체(예: GoDaddy, Namecheap) 로그인
2. DNS 설정 페이지로 이동
3. CNAME 레코드 추가:
   ```
   Type: CNAME
   Name: @ (또는 www)
   Value: goodpeople-usa.pages.dev
   TTL: 자동 (또는 3600)
   ```
4. 저장 → 10-60분 후 적용

---

## 🔧 자주 발생하는 문제 해결

### 문제 1: "이미지가 안 보여요"
**원인**: 이미지 경로 문제  
**해결**:
```html
<!-- 틀린 경로 -->
<img src="/images/logo.png">

<!-- 올바른 경로 -->
<img src="images/logo.png">
```

### 문제 2: "한국어가 안 나와요"
**원인**: 브라우저 캐시  
**해결**:
1. `Ctrl + Shift + Delete` → 캐시 삭제
2. 또는 `Ctrl + F5`로 강제 새로고침
3. `i18n.js` 버전 업데이트:
   ```html
   <script src="js/i18n.js?v=2.9.4" defer></script>
   ```

### 문제 3: "Git push가 안돼요"
**원인**: 인증 문제  
**해결**:
1. GitHub Personal Access Token 생성:
   - GitHub → Settings → Developer settings
   - Personal access tokens → Generate new token
   - repo 권한 선택
2. 토큰을 비밀번호 대신 사용

### 문제 4: "Cloudflare 배포 실패"
**원인**: 빌드 설정 오류  
**해결**:
1. Cloudflare Pages → Settings → Builds & deployments
2. 설정 확인:
   - Framework preset: **None**
   - Build command: **(비워둠)**
   - Build output directory: **/**

### 문제 5: "Live Server가 안 열려요"
**원인**: 확장 미설치 또는 포트 충돌  
**해결**:
1. Live Server 재설치
2. 또는 포트 변경:
   - VS Code Settings → "Live Server: Port"
   - 5500 → 5501로 변경

---

## 📊 Cloudflare Pages 무료 플랜 혜택

### 무료로 제공되는 것들:
- ✅ **무제한 대역폭** (트래픽 제한 없음)
- ✅ **무제한 요청** (방문자 수 제한 없음)
- ✅ **500 빌드/월** (충분함)
- ✅ **자동 HTTPS** (SSL 인증서 무료)
- ✅ **글로벌 CDN** (전 세계 빠른 속도)
- ✅ **Git 자동 배포** (푸시하면 자동 배포)
- ✅ **커스텀 도메인** (무제한)
- ✅ **Preview 배포** (Pull Request마다 미리보기)

### 성능:
- ⚡ **로딩 속도**: 매우 빠름 (CDN)
- 🔒 **보안**: 자동 HTTPS, DDoS 방어
- 📈 **안정성**: 99.99% 가동률

---

## ✅ 최종 체크리스트

배포 전 확인:

### 로컬 테스트:
- [ ] 모든 페이지가 정상 로딩
- [ ] 이미지가 모두 표시됨
- [ ] 언어 전환 작동 (EN ↔ KO)
- [ ] 네비게이션 메뉴 작동
- [ ] 모바일 화면도 정상
- [ ] 브라우저 콘솔에 에러 없음

### Git/GitHub:
- [ ] Git 설치 완료
- [ ] .gitignore 파일 생성
- [ ] 첫 커밋 완료
- [ ] GitHub 저장소 생성
- [ ] 푸시 성공

### Cloudflare Pages:
- [ ] 계정 생성 완료
- [ ] GitHub 연동 완료
- [ ] 프로젝트 생성 완료
- [ ] 첫 배포 성공
- [ ] URL 접속 확인
- [ ] HTTPS 작동 확인

---

## 🎉 완료했습니다!

이제 VS Code에서 수정하고 Cloudflare에 자동 배포하는 환경이 완성되었습니다!

### 작업 흐름 요약:
```
VS Code에서 수정
   ↓
Live Server로 테스트
   ↓
Git 커밋 (git commit)
   ↓
GitHub 푸시 (git push)
   ↓
Cloudflare 자동 배포 (1-2분)
   ↓
완료! ✅
```

### 도움이 필요하면:
- **ChatGPT**: 코딩 질문
- **Cloudflare 지원**: https://community.cloudflare.com
- **GitHub 문서**: https://docs.github.com

---

**작성일**: 2026-02-25  
**버전**: v2.9.3  
**상태**: ✅ 배포 준비 완료

**성공적인 배포를 기원합니다!** 🚀💪
