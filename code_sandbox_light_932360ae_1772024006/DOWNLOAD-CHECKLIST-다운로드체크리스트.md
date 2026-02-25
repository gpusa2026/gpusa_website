# Good People International USA - 필수 파일 다운로드 리스트
**날짜**: 2026-02-25  
**버전**: v2.9.3  
**총 파일 수**: 약 30개 (핵심 파일만)

---

## 📥 다운로드 체크리스트

### ✅ **1단계: HTML 파일 (20개)**

#### 메인 페이지 (6개):
- [ ] `index.html` (40 KB)
- [ ] `about.html` (27 KB)
- [ ] `programs.html` (29 KB)
- [ ] `stories.html` (34 KB)
- [ ] `contact.html` (20 KB)
- [ ] `donate.html` (24 KB)

#### About 섹션 (5개):
- [ ] `greeting.html` (18 KB)
- [ ] `our-history.html` (31 KB)
- [ ] `what-we-believe.html` (43 KB)
- [ ] `where-we-work.html` (73 KB)
- [ ] `financial-accountability.html` (20 KB)

#### 프로그램 페이지 (7개):
- [ ] `program-education.html` (47 KB)
- [ ] `program-healthcare.html` (39 KB)
- [ ] `program-wash.html` (34 KB)
- [ ] `program-community-development.html` (35 KB)
- [ ] `program-emergency-relief.html` (49 KB)
- [ ] `program-dprk.html` (31 KB)
- [ ] `program-domestic.html` (23 KB)

#### 기부 페이지 (2개):
- [ ] `donate-one-time.html` (25 KB)
- [ ] `donate-recurring.html` (25 KB)

---

### ✅ **2단계: CSS 폴더**

**경로**: `css/`

- [ ] `css/style.css` (78 KB)
- [ ] `css/lang-dropdown-fix.css` (0.8 KB)

---

### ✅ **3단계: JavaScript 폴더**

**경로**: `js/`

- [ ] `js/i18n.js` (257 KB) ⭐ 가장 중요
- [ ] `js/main.js` (22 KB)

---

### ✅ **4단계: 이미지 폴더**

**경로**: `images/`

**전체 폴더 다운로드** (약 50-100개 파일)

주요 이미지:
- `images/goodpeople-usa-logo.png`
- `images/goodpeople-usa-logo-white.png`
- `images/donate-button-new.png`
- `images/social-youtube-icon.png`
- `images/social-facebook-icon.png`
- `images/social-instagram-icon.png`
- `images/favicon-igusa.png`
- 기타 프로그램 이미지들...

---

### ✅ **5단계: 기타 필수 파일**

- [ ] `favicon.ico` (526 bytes)
- [ ] `robots.txt` (321 bytes)
- [ ] `sitemap.xml` (5 KB)

---

### ✅ **6단계: 선택 파일 (권장)**

- [ ] `README.md` (137 KB)
- [ ] `404.html` (8 KB)
- [ ] `privacy-policy.html` (16 KB)
- [ ] `terms-of-service.html` (19 KB)

---

## 📂 최종 폴더 구조

다운로드 완료 후 이렇게 정리하세요:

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
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── README.md
├── 404.html
├── css/
│   ├── style.css
│   └── lang-dropdown-fix.css
├── js/
│   ├── i18n.js
│   └── main.js
└── images/
    └── (모든 이미지 파일)
```

---

## 🔧 다운로드 방법

### GenSpark AI 화면에서:

1. **"파일 (248)"** 섹션에서 **"확장 ∨"** 버튼 클릭
2. 위 체크리스트의 파일들을 하나씩 찾아서 다운로드
3. 로컬 컴퓨터에 `goodpeople-usa` 폴더 생성
4. 다운로드한 파일들을 폴더 구조에 맞게 정리

### 폴더별 다운로드 팁:

#### CSS 폴더:
1. `css` 폴더 생성
2. `style.css` 다운로드 → `css/` 안에 저장
3. `lang-dropdown-fix.css` 다운로드 → `css/` 안에 저장

#### JS 폴더:
1. `js` 폴더 생성
2. `i18n.js` 다운로드 → `js/` 안에 저장
3. `main.js` 다운로드 → `js/` 안에 저장

#### Images 폴더:
1. `images` 폴더 생성
2. 모든 이미지 파일 다운로드 → `images/` 안에 저장

---

## ⚡ 빠른 다운로드 순서

### 최우선 (이것만 있어도 작동):
1. `index.html`
2. `css/style.css`
3. `js/i18n.js`
4. `js/main.js`
5. `images/` 폴더 전체

### 그 다음 (주요 페이지):
6. `about.html`
7. `programs.html`
8. `stories.html`
9. `contact.html`
10. `donate.html`

### 마지막 (나머지 페이지):
11-20. 나머지 HTML 페이지들
21-23. 기타 파일들

---

## 🎯 다운로드 완료 후

### 1. 로컬 테스트:
```bash
# VS Code 열기
code goodpeople-usa

# Live Server로 테스트
# index.html 우클릭 → "Open with Live Server"
```

### 2. 작동 확인:
- [ ] 홈페이지 로딩 확인
- [ ] 이미지 표시 확인
- [ ] 언어 전환 (EN ↔ KO) 확인
- [ ] 네비게이션 메뉴 작동 확인

### 3. 문제 발생 시:
- 브라우저 콘솔(F12) 확인
- 파일 경로 확인
- 누락된 파일 재다운로드

---

## 📝 참고

### 파일 이름 검색 팁:
GenSpark AI 파일 목록에서 `Ctrl+F`로 파일명 검색:
- `index.html`
- `style.css`
- `i18n.js`
- 등등...

### 다운로드 우선순위:
1. ⭐⭐⭐ HTML 파일 (20개) - 가장 중요
2. ⭐⭐⭐ JS 파일 (2개) - 필수
3. ⭐⭐ CSS 파일 (2개) - 필수
4. ⭐⭐ Images 폴더 - 중요
5. ⭐ 기타 파일 - 있으면 좋음

---

**작성일**: 2026-02-25  
**상태**: ✅ 다운로드 준비 완료

**모든 파일을 다운로드하면 약 1-2 MB 정도 됩니다** (이미지 제외)
