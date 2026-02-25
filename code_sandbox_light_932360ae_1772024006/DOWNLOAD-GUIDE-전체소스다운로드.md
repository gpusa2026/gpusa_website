# Good People International USA - 전체 소스 다운로드 가이드
**날짜**: 2026-02-25  
**버전**: v2.9.3

---

## 📥 다운로드 방법

### **방법 1: Publish 탭에서 다운로드** (가장 쉬움) ⭐

현재 작업 환경에서:
1. **Publish** 탭 클릭
2. **"Download Project"** 또는 **"Export Project"** 버튼 클릭
3. ZIP 파일 다운로드
4. 압축 해제하면 모든 파일 포함됨

---

### **방법 2: 필수 파일만 선택 다운로드**

#### **웹사이트 구동에 필요한 필수 파일**:

#### A. HTML 파일 (20개):
```
✅ 필수 (메인 페이지들):
1.  index.html               (40 KB)  - 홈페이지
2.  about.html               (27 KB)  - 소개
3.  programs.html            (29 KB)  - 사업 개요
4.  stories.html             (34 KB)  - 스토리 & 뉴스
5.  contact.html             (20 KB)  - 문의하기
6.  donate.html              (24 KB)  - 기부 페이지

✅ About 섹션 (5개):
7.  greeting.html            (18 KB)  - 이사장 인사말
8.  our-history.html         (31 KB)  - 연혁
9.  what-we-believe.html     (43 KB)  - 우리의 신념
10. where-we-work.html       (73 KB)  - 사업 지역
11. financial-accountability.html (20 KB) - 재정 투명성

✅ 프로그램 페이지 (7개):
12. program-education.html   (47 KB)  - 교육
13. program-healthcare.html  (39 KB)  - 보건의료
14. program-wash.html        (34 KB)  - WASH
15. program-community-development.html (35 KB) - 지역사회 개발
16. program-emergency-relief.html (49 KB) - 긴급구호
17. program-dprk.html        (31 KB)  - 대북 사업
18. program-domestic.html    (23 KB)  - 미국 국내 프로그램

✅ 기부 페이지 (2개):
19. donate-one-time.html     (25 KB)  - 일회성 기부
20. donate-recurring.html    (25 KB)  - 정기 기부

⚠️ 선택 (법적 페이지들 - 영어만):
- privacy-policy.html        (16 KB)  - 개인정보 처리방침
- terms-of-service.html      (19 KB)  - 이용약관
- 404.html                   (8 KB)   - 404 에러 페이지
```

#### B. CSS 파일 (2개):
```
css/
  ✅ style.css               (78 KB)  - 메인 스타일시트
  ✅ lang-dropdown-fix.css   (0.8 KB) - 언어 드롭다운 수정
```

#### C. JavaScript 파일 (2개):
```
js/
  ✅ i18n.js                 (257 KB) - 번역 데이터 (v2.9.3)
  ✅ main.js                 (22 KB)  - 메인 스크립트
```

#### D. 이미지 폴더:
```
images/
  (모든 이미지 파일 - 필수)
  - 로고, 프로그램 이미지, 아이콘 등
  - 약 50-100개 파일
```

#### E. 기타 필수 파일:
```
✅ favicon.ico               (526 bytes) - 파비콘
✅ robots.txt                (321 bytes) - 검색엔진 설정
✅ sitemap.xml               (5 KB)      - 사이트맵
```

#### F. 선택 사항 (있으면 좋음):
```
📄 README.md                 (137 KB)    - 프로젝트 문서
📄 VSCODE-CLOUDFLARE-배포가이드-한국어.md (16 KB) - 배포 가이드
📁 videos/                   - 비디오 파일 (있다면)
📁 blog-pdfs/                - PDF 파일들 (있다면)
```

---

## 📂 최소 필수 파일 구조

웹사이트가 작동하기 위한 최소 구조:

```
goodpeople-usa/
├── index.html                    ✅ 필수
├── about.html                    ✅ 필수
├── programs.html                 ✅ 필수
├── stories.html                  ✅ 필수
├── contact.html                  ✅ 필수
├── donate.html                   ✅ 필수
├── greeting.html                 ✅ 필수
├── our-history.html              ✅ 필수
├── what-we-believe.html          ✅ 필수
├── where-we-work.html            ✅ 필수
├── financial-accountability.html ✅ 필수
├── program-education.html        ✅ 필수
├── program-healthcare.html       ✅ 필수
├── program-wash.html             ✅ 필수
├── program-community-development.html ✅ 필수
├── program-emergency-relief.html ✅ 필수
├── program-dprk.html             ✅ 필수
├── program-domestic.html         ✅ 필수
├── donate-one-time.html          ✅ 필수
├── donate-recurring.html         ✅ 필수
├── favicon.ico                   ✅ 필수
├── robots.txt                    ✅ 필수
├── sitemap.xml                   ✅ 필수
├── css/
│   ├── style.css                 ✅ 필수
│   └── lang-dropdown-fix.css     ✅ 필수
├── js/
│   ├── i18n.js                   ✅ 필수
│   └── main.js                   ✅ 필수
└── images/
    └── (모든 이미지 파일)        ✅ 필수
```

**총 파일 수**: 약 25개 HTML + 4개 CSS/JS + 이미지 + 기타

---

## 💾 다운로드 체크리스트

### 1단계: HTML 파일 다운로드 (20개)
- [ ] index.html
- [ ] about.html
- [ ] programs.html
- [ ] stories.html
- [ ] contact.html
- [ ] donate.html
- [ ] greeting.html
- [ ] our-history.html
- [ ] what-we-believe.html
- [ ] where-we-work.html
- [ ] financial-accountability.html
- [ ] program-education.html
- [ ] program-healthcare.html
- [ ] program-wash.html
- [ ] program-community-development.html
- [ ] program-emergency-relief.html
- [ ] program-dprk.html
- [ ] program-domestic.html
- [ ] donate-one-time.html
- [ ] donate-recurring.html

### 2단계: CSS 폴더 다운로드
- [ ] css/style.css
- [ ] css/lang-dropdown-fix.css

### 3단계: JavaScript 폴더 다운로드
- [ ] js/i18n.js
- [ ] js/main.js

### 4단계: 이미지 폴더 다운로드
- [ ] images/ (전체 폴더)

### 5단계: 기타 파일 다운로드
- [ ] favicon.ico
- [ ] robots.txt
- [ ] sitemap.xml

### 6단계: 선택 파일 (있으면 다운로드)
- [ ] README.md
- [ ] VSCODE-CLOUDFLARE-배포가이드-한국어.md
- [ ] videos/ (있다면)

---

## 📦 다운로드 후 확인사항

### 1. 폴더 구조 확인:
```bash
# 터미널에서 확인 (Windows: PowerShell 또는 CMD)
dir goodpeople-usa

# 또는
ls -la goodpeople-usa
```

### 2. 필수 파일 존재 확인:
- ✅ index.html 있음
- ✅ css/style.css 있음
- ✅ js/i18n.js 있음
- ✅ images/ 폴더 있음

### 3. 로컬 테스트:
```bash
# Python이 설치되어 있다면
cd goodpeople-usa
python -m http.server 8000

# 브라우저에서 접속:
# http://localhost:8000
```

또는 VS Code에서:
1. VS Code 열기
2. Live Server 확장 설치
3. index.html 우클릭 → "Open with Live Server"

---

## 🚨 주의사항

### 절대 경로 주의:
모든 파일은 **상대 경로**를 사용해야 합니다:

```html
<!-- ✅ 올바른 경로 -->
<link rel="stylesheet" href="css/style.css">
<script src="js/i18n.js"></script>
<img src="images/logo.png">

<!-- ❌ 잘못된 경로 -->
<link rel="stylesheet" href="/css/style.css">
<script src="/js/i18n.js"></script>
<img src="/images/logo.png">
```

### 파일명 대소문자:
- Linux/Mac에서는 대소문자를 구분합니다
- Windows에서는 구분하지 않지만, 배포 시 문제가 될 수 있습니다
- 가능하면 소문자로 통일 (예: `index.html`, `style.css`)

---

## 🎯 다음 단계

다운로드 완료 후:

1. **압축 해제** (ZIP 파일인 경우)
2. **폴더 구조 확인**
3. **로컬 테스트** (Live Server 또는 Python 서버)
4. **VS Code에서 열기**
5. **Git 초기화** (선택)
6. **GitHub 업로드** (선택)
7. **Cloudflare 배포** (선택)

자세한 내용은 **VSCODE-CLOUDFLARE-배포가이드-한국어.md** 파일을 참조하세요!

---

## 💡 팁

### 1. 파일이 너무 많아 보인다면:
처음에는 **HTML 파일 20개 + css + js + images** 만 다운로드하세요.
나머지 문서 파일들(.md)은 나중에 필요할 때 다운로드하면 됩니다.

### 2. 이미지 파일이 너무 크다면:
- 우선 HTML/CSS/JS만 다운로드
- 이미지는 나중에 추가
- 임시로 placeholder 이미지 사용 가능

### 3. 한 번에 다운로드하기 어렵다면:
1일차: HTML 파일들 (20개)
2일차: CSS/JS + 이미지
3일차: 나머지 파일들

---

**작성일**: 2026-02-25  
**버전**: v2.9.3  
**상태**: ✅ 다운로드 준비 완료

**Happy coding!** 🚀
