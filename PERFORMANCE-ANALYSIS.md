# Good People International USA - 웹사이트 성능 분석 보고서
**날짜**: 2026-02-25  
**버전**: v1.0

---

## 📊 현재 상태 분석

### 1. **파일 크기 측정**

#### JavaScript 파일
- **i18n.js**: 256.6 KB (약 257 KB)
  - 580+ 영어/한국어 번역 키 쌍 (1,160+ 총 엔트리)
  - 전체 사이트 번역 데이터 포함
- **main.js**: 22.4 KB
- **총 JS 크기**: ~279 KB

#### CSS 파일
- **style.css**: 78.0 KB
- **lang-dropdown-fix.css**: 0.8 KB
- **총 CSS 크기**: ~79 KB

#### 외부 리소스
- Font Awesome CDN: ~80 KB (캐시 가능)
- Google Fonts (Inter, Poppins): ~20-30 KB (캐시 가능)

### 2. **페이지 크기**
- **index.html**: 40 KB
- **stories.html**: 34 KB
- **program-emergency-relief.html**: 49 KB (최대)
- **평균 HTML 페이지**: 30-35 KB

---

## ⚠️ 성능 우려 사항

### 🔴 **주요 문제: i18n.js 파일 크기 (257 KB)**

#### 문제점:
1. **대용량 번역 파일**
   - 580+ 키 × 2개 언어 = 1,160+ 엔트리
   - 모든 번역 데이터를 한 파일에 로드
   - 사용자가 영어만 사용해도 한국어 데이터 모두 다운로드
   
2. **초기 로딩 시간 증가**
   - 모바일 3G 연결: 2.5-4초 (257 KB ÷ 70-100 KB/s)
   - 4G LTE: 0.8-1.5초 (257 KB ÷ 200-300 KB/s)
   - WiFi: 0.3-0.5초 (257 KB ÷ 500-800 KB/s)

3. **Render-blocking**
   - i18n.js가 `<script src="js/i18n.js?v=2.6.0"></script>`로 로드됨
   - `defer` 또는 `async` 속성 없음 → **렌더링 차단**

---

## ✅ 현재 잘 구현된 부분

### 1. **CSS 최적화**
- Font Awesome CDN: `media="print" onload="this.media='all'"` 사용 → 비차단 로딩 ✅
- Google Fonts: `&display=swap` 사용 → FOIT 방지 ✅
- Critical CSS를 `<style>` 태그에 인라인 ✅

### 2. **리소스 프리로딩**
```html
<link rel="preload" href="css/style.css" as="style">
<link rel="preload" href="images/goodpeople-usa-logo-white.png" as="image">
```
→ 중요한 리소스 우선 로딩 ✅

### 3. **이미지 최적화 권장사항 준수**
- YouTube embed 사용 → 비디오 파일 직접 호스팅 안 함 ✅
- 외부 이미지 URL 사용 시 CDN 활용 가능

### 4. **캐싱 전략**
- `i18n.js?v=2.6.0` → 버전 쿼리 파라미터 사용 ✅
- 브라우저 캐싱 활용 가능

---

## 🚀 성능 개선 권장사항

### 🔥 **1. i18n.js 분할 로딩 (Code Splitting)**

#### 옵션 A: 언어별 분리
```javascript
// i18n-en.js (약 128 KB)
const translations_en = { /* English only */ };

// i18n-ko.js (약 128 KB)
const translations_ko = { /* Korean only */ };

// i18n-loader.js (약 1 KB)
function loadLanguage(lang) {
    const script = document.createElement('script');
    script.src = `js/i18n-${lang}.js?v=2.9.3`;
    document.head.appendChild(script);
}
```

**효과**: 
- 초기 로딩 시 128 KB만 다운로드 (50% 감소)
- 사용자가 선택한 언어만 로드

#### 옵션 B: 페이지별 분리
```javascript
// i18n-common.js (약 50 KB) - 네비게이션, Footer 등
// i18n-programs.js (약 100 KB) - 프로그램 페이지
// i18n-stories.js (약 50 KB) - 스토리 페이지
// i18n-donate.js (약 30 KB) - 기부 페이지
```

**효과**:
- 각 페이지에서 필요한 데이터만 로드
- 초기 로딩: 50-80 KB (약 70% 감소)

---

### 🔥 **2. i18n.js 로딩 최적화**

#### 현재 코드:
```html
<script src="js/i18n.js?v=2.6.0"></script>
```

#### 개선안:
```html
<script src="js/i18n.js?v=2.9.3" defer></script>
```

또는 더 공격적으로:
```html
<link rel="preload" href="js/i18n.js?v=2.9.3" as="script">
<script src="js/i18n.js?v=2.9.3" defer></script>
```

**효과**:
- HTML 파싱과 병렬로 다운로드
- 렌더링 차단 방지
- FCP (First Contentful Paint) 개선

---

### 🔥 **3. i18n.js 압축 (Minification)**

현재 파일에는 주석과 공백이 많습니다:
```javascript
// Good People International USA - i18n Translations
// Version: 2.9.3 - Updated 2026-02-25 - Added Footer Quick Links translation keys
// Last update: Added footer.about, footer.whatWeDo, footer.stories translation keys
// Total translation keys: ~580+ English/Korean pairs
```

**Minify 후 예상 크기**:
- 현재: 257 KB
- Minify 후: 약 180-200 KB (약 20-30% 감소)

**방법**:
- UglifyJS, Terser 등 사용
- 주석, 공백, 불필요한 줄바꿈 제거

---

### 🟡 **4. 이미지 최적화**

#### 현재 상태:
```
images/goodpeople-usa-logo-white.png
images/social-youtube-icon.png
images/social-facebook-icon.png
images/social-instagram-icon.png
```

**권장사항**:
1. **WebP 형식 사용**
   - PNG 대비 25-35% 크기 감소
   - 브라우저 지원: 95%+

2. **SVG 사용 (아이콘 및 로고)**
   - 소셜 미디어 아이콘 → SVG로 변환
   - 크기: 5-10 KB → 1-2 KB

3. **Lazy Loading**
   ```html
   <img src="image.jpg" loading="lazy" alt="...">
   ```

---

### 🟡 **5. 캐싱 정책 강화**

#### 권장 HTTP 헤더:
```http
# Static assets (images, fonts)
Cache-Control: public, max-age=31536000, immutable

# CSS, JS with versioning
Cache-Control: public, max-age=31536000, immutable

# HTML pages
Cache-Control: public, max-age=3600, must-revalidate
```

---

## 📈 예상 성능 개선 효과

### 시나리오 1: i18n.js 언어별 분리 + defer 적용
| 지표 | 현재 | 개선 후 | 개선율 |
|------|------|---------|--------|
| 초기 JS 다운로드 | 279 KB | 151 KB | **46% 감소** |
| 3G 로딩 시간 | 3.5초 | 1.9초 | **46% 감소** |
| FCP (First Contentful Paint) | ~2.0초 | ~1.2초 | **40% 개선** |

### 시나리오 2: 모든 최적화 적용
| 지표 | 현재 | 개선 후 | 개선율 |
|------|------|---------|--------|
| 초기 JS 다운로드 | 279 KB | 110 KB | **61% 감소** |
| 3G 로딩 시간 | 3.5초 | 1.4초 | **60% 감소** |
| FCP | ~2.0초 | ~0.9초 | **55% 개선** |

---

## 🎯 우선순위별 실행 계획

### 🔴 **긴급 (High Priority)**
1. ✅ **i18n.js에 `defer` 속성 추가** (5분)
   - 즉시 적용 가능
   - 렌더링 차단 제거

2. ✅ **i18n.js 언어별 분리** (1-2시간)
   - 가장 큰 성능 개선 효과
   - 초기 로딩 시간 50% 감소

### 🟡 **중요 (Medium Priority)**
3. **i18n.js Minify** (30분)
   - 20-30% 추가 크기 감소
   - 빌드 프로세스에 추가

4. **이미지 WebP 변환** (1-2시간)
   - 이미지 크기 25-35% 감소
   - Lighthouse 점수 개선

### 🟢 **권장 (Low Priority)**
5. **소셜 아이콘 SVG 변환** (30분)
   - 추가 5-10 KB 절약

6. **Lazy Loading 적용** (30분)
   - 아래쪽 이미지에 적용
   - LCP (Largest Contentful Paint) 개선

---

## 🏁 결론

### 현재 상태 평가: **⚠️ 개선 필요**

**주요 문제**:
- i18n.js (257 KB)가 렌더링을 차단하고 있음
- 모든 번역 데이터를 한 번에 로드하여 불필요한 트래픽 발생

**긍정적인 부분**:
- CSS 로딩 최적화 잘 구현됨
- 리소스 프리로딩 활용
- 외부 CDN 활용

### 권장 조치:
1. **즉시**: i18n.js에 `defer` 추가
2. **단기**: 언어별 파일 분리 구현
3. **중기**: Minify 및 이미지 최적화

이러한 개선을 통해 **초기 로딩 시간을 50-60% 단축**할 수 있으며, 모바일 사용자 경험이 크게 향상될 것입니다.

---

**작성자**: AI Assistant  
**검토일**: 2026-02-25  
**다음 검토 예정**: 최적화 적용 후
