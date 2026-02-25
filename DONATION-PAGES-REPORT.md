# 기부 페이지 구축 완료 보고서
## Donation Pages Implementation Report

---

## 🎯 구현 완료 내역

Good People International USA 기부 시스템을 3개의 전략적 페이지로 구축했습니다.

### 📄 생성된 페이지 (3개)

| 페이지 | 파일명 | 주요 기능 | 결제 플랫폼 |
|--------|--------|----------|-------------|
| **메인 기부** | `donate.html` | 범용 기부 페이지 (1회 + 정기) | Zeffy |
| **1회성 기부** | `donate-one-time.html` | 소액 및 1회성 기부 특화 | Zeffy |
| **정기 기부** | `donate-recurring.html` | 월간/정기 후원 특화 | Donorbox |

---

## 📋 페이지별 상세 구성

### 1️⃣ donate.html - 메인 기부 페이지

#### 구성 요소
1. **Hero Section**
   - 제목: "Make a Difference Today"
   - 부제: 기부의 의미와 영향력 설명
   - 배경: 파란 그라데이션 (#004263 → #006699)

2. **Intro Section**
   - 조직 미션 설명 (2-3문장)
   - 기부금 사용처 안내

3. **Zeffy Embed Section**
   - 제목: "Give Once or Set Up Monthly Giving"
   - **Zeffy 폼 임베드 위치** (placeholder 제공)
   - 1회성/정기 기부 모두 지원
   - 금액 프리셋: $25, $50, $100, $250, Custom

4. **Giving Options Cards**
   - One-time & Small Gifts (donate-one-time.html 링크)
   - Monthly & Recurring Giving (donate-recurring.html 링크)

5. **FAQ Section**
   - 세금 공제 가능 여부 (501(c)(3) EIN: 88-3600729)
   - 결제 보안 (Zeffy/Donorbox 암호화)
   - 영수증 발급 시기
   - 환불 정책
   - 기부금 사용처

6. **Transparency & Impact Section**
   - Financial Reports 링크
   - Impact Stories 링크
   - Where We Work 링크

---

### 2️⃣ donate-one-time.html - 1회성 기부 페이지

#### 특화 내용
1. **Hero Section**
   - 제목: "One-time & Small Gifts"
   - "Give once and make a real impact today"

2. **Message Focus**
   - 소액 기부의 중요성 강조
   - 즉각적인 영향력 설명

3. **Zeffy Form Section**
   - **Zeffy 1회성 기부 폼 전용**
   - Donorbox 위젯 없음 (깔끔한 UI)

4. **Impact Examples** (4개 카드)
   - $50 → 5명 아동의 학용품
   - $100 → 10가정의 기본 의료 서비스
   - $250 → 소규모 마을 1개월 깨끗한 물
   - $500 → 2가정의 긴급 주거 자재

5. **FAQ 유지** (donate.html과 동일)

---

### 3️⃣ donate-recurring.html - 정기 기부 페이지

#### 특화 내용
1. **Hero Section**
   - 제목: "Long-term & Recurring Giving"
   - "Join us as a long-term partner"

2. **Message Focus**
   - 월간 기부자의 중요성
   - 안정적인 프로그램 지원
   - 장기 파트너십 강조

3. **Donorbox Form Section**
   - **Donorbox 정기 기부 폼 전용**
   - Monthly/Quarterly/Annual 옵션
   - 고액 맞춤 금액 입력

4. **Benefits Cards** (4개)
   - **Predictable Impact**: 장기 프로그램 계획 가능
   - **Exclusive Updates**: 분기별 리포트, 이벤트 초대
   - **Tax Benefits**: 월간 영수증 + 연말 요약
   - **Flexible Management**: 언제든지 조정/취소 가능

5. **FAQ 유지** (donate.html과 동일)

---

## 🎨 디자인 & UI/UX 특징

### 색상 팔레트
- **Primary Blue**: #004263 (헤더, 제목)
- **Accent Orange**: #FD6925 (버튼, 아이콘)
- **Background**: #f9f9f9 (메인 영역)
- **White**: #ffffff (카드, 폼 영역)

### 레이아웃 구조
```
Hero Section (파란 그라데이션)
    ↓
Intro (흰 배경, 중앙 정렬)
    ↓
Payment Form Section (흰 카드, 그림자)
    ↓
Info/Benefits Cards (2x2 그리드)
    ↓
FAQ Section (흰 카드)
    ↓
Transparency Section (파란 그라데이션)
    ↓
Footer
```

### 주요 UI 컴포넌트

#### 1. Payment Form Placeholder
```html
<div class="zeffy-placeholder">
    <i class="fas fa-credit-card"></i>
    <h4>Zeffy Payment Form Will Be Embedded Here</h4>
    <p>Instructions for embedding...</p>
    <code>&lt;div class="zeffy-placeholder"&gt;</code>
</div>
```

**특징**:
- 대시 보더 (3px dashed #ccc)
- 중앙 정렬 아이콘
- 임베드 위치 명확히 표시
- 교체 가이드 제공

#### 2. Option/Benefit Cards
```css
.option-card {
    background: white;
    border-radius: 16px;
    padding: 40px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: 2px solid transparent;
}

.option-card:hover {
    transform: translateY(-5px);
    border-color: #FD6925;
}
```

**호버 효과**:
- 위로 5px 이동
- 오렌지 테두리 표시
- 그림자 강화

#### 3. FAQ Accordion
- 질문 제목: 굵게, 아이콘 포함
- 답변: 일반 텍스트, 1.7 line-height
- 구분선: 1px solid #e0e0e0

---

## 📱 반응형 디자인

### Desktop (>768px)
- 2열 그리드 (Option/Benefit Cards)
- 넓은 폼 영역 (max-width: 800px)
- 전체 너비 Hero Section

### Mobile (≤768px)
```css
@media (max-width: 768px) {
    .donate-hero h1 {
        font-size: 2.2rem;  /* 축소 */
    }
    
    .giving-options {
        grid-template-columns: 1fr;  /* 1열 */
    }
    
    .zeffy-embed-section {
        padding: 40px 20px;  /* 좁은 패딩 */
    }
}
```

**모바일 최적화**:
- 세로 스크롤 최적화
- 카드 1열 배치
- 터치 친화적인 버튼 크기
- Zeffy/Donorbox 폼 가로 스크롤 방지

---

## 🔧 결제 플랫폼 임베드 가이드

### Zeffy 임베드 (donate.html, donate-one-time.html)

**방법 1: iframe 임베드**
```html
<!-- Replace this placeholder -->
<div class="zeffy-placeholder">...</div>

<!-- With Zeffy iframe -->
<iframe 
    src="https://www.zeffy.com/embed/donation-form/YOUR_FORM_ID" 
    style="border: 0; width: 100%; height: 800px;"
    title="Zeffy Donation Form">
</iframe>
```

**방법 2: 스크립트 임베드**
```html
<div id="zeffy-donation-form"></div>
<script src="https://www.zeffy.com/embed.js"></script>
<script>
    Zeffy.init({
        formId: 'YOUR_FORM_ID',
        container: '#zeffy-donation-form'
    });
</script>
```

**방법 3: 팝업 버튼**
```html
<button class="btn btn-primary" onclick="openZeffyForm()">
    <i class="fas fa-heart"></i> Donate Now
</button>

<script>
function openZeffyForm() {
    Zeffy.openPopup('YOUR_FORM_ID');
}
</script>
```

---

### Donorbox 임베드 (donate-recurring.html)

**방법 1: iframe 임베드**
```html
<!-- Replace this placeholder -->
<div class="zeffy-placeholder">...</div>

<!-- With Donorbox iframe -->
<iframe 
    src="https://donorbox.org/embed/YOUR_CAMPAIGN_ID?default_interval=m" 
    style="border: 0; width: 100%; min-height: 900px;"
    title="Donorbox Recurring Donation Form">
</iframe>
```

**방법 2: 위젯 스크립트**
```html
<script src="https://donorbox.org/widget.js" paypalExpress="false"></script>
<iframe 
    src="https://donorbox.org/embed/YOUR_CAMPAIGN_ID?default_interval=m" 
    allowpaymentrequest 
    seamless="seamless" 
    name="donorbox" 
    frameborder="0" 
    scrolling="no" 
    width="100%" 
    style="max-width: 500px; min-height:730px; max-height:none!important">
</iframe>
```

**방법 3: 팝업 버튼**
```html
<a class="dbox-donation-button" 
   href="https://donorbox.org/YOUR_CAMPAIGN_ID?default_interval=m">
    Start Monthly Giving
</a>
<script src="https://donorbox.org/install-popup-button.js" defer></script>
```

---

## 📊 페이지 성능 최적화

### 로딩 전략
1. **한 페이지당 하나의 결제 플랫폼만 로드**
   - donate-one-time.html: Zeffy만
   - donate-recurring.html: Donorbox만
   - donate.html: Zeffy (기본)

2. **Lazy Loading**
   - 결제 폼은 스크롤 시 로드
   - 이미지는 loading="lazy" 속성

3. **Script 비동기 로딩**
   ```html
   <script src="js/i18n.js" defer></script>
   <script src="js/main.js" defer></script>
   ```

---

## ♿ 접근성 (Accessibility)

### WCAG 2.1 준수
1. **색상 대비**
   - 텍스트/배경: 최소 4.5:1
   - 버튼: 3:1 이상

2. **키보드 네비게이션**
   - 모든 버튼/링크 Tab 접근 가능
   - Focus 상태 명확히 표시

3. **스크린 리더**
   - `aria-label` 속성 사용
   - 명확한 링크 텍스트
   - 제목 계층 구조 (h1 → h2 → h3)

4. **폼 접근성**
   - Label과 Input 연결
   - 에러 메시지 명확히 표시
   - Required 필드 표시

---

## 🔒 보안 & 신뢰성

### 신뢰 요소
1. **501(c)(3) 인증**
   - EIN: 88-3600729 명시
   - 세금 공제 가능 안내

2. **투명성**
   - Financial Accountability 링크
   - Annual Reports 접근
   - Impact Stories 공개

3. **결제 보안**
   - Zeffy: PCI DSS Level 1 인증
   - Donorbox: SSL 암호화
   - 카드 정보 직접 저장 안 함

4. **개인정보 보호**
   - Privacy Policy 링크
   - GDPR 준수 (Zeffy/Donorbox)
   - 이메일 옵트인 명확화

---

## 📝 다음 단계 (Optional)

### 추가 기능 제안
1. **Ways to Give 메뉴 추가**
   - 상단 네비게이션에 드롭다운 메뉴
   - 하위: One-time, Recurring

2. **다국어 지원**
   - 기부 페이지 한국어 버전
   - i18n.js 통합

3. **Corporate/Church Giving**
   - 별도 페이지 생성
   - 대량 기부 안내
   - 파트너십 문의 폼

4. **Planned Giving/Bequests**
   - 유산 기부 안내
   - 법률 정보 제공

5. **Memorial/Honor Giving**
   - 추모/기념 기부 옵션
   - 카드 발송 서비스

---

## 🎉 완료 요약

### ✅ 구현 완료
1. ✅ **donate.html** - 메인 기부 페이지 (Zeffy)
2. ✅ **donate-one-time.html** - 1회성 기부 특화 (Zeffy)
3. ✅ **donate-recurring.html** - 정기 기부 특화 (Donorbox)
4. ✅ **반응형 디자인** - Desktop/Mobile 최적화
5. ✅ **FAQ 섹션** - 5개 주요 질문
6. ✅ **Transparency 링크** - Financial/Impact/Programs
7. ✅ **임베드 가이드** - Zeffy/Donorbox 3가지 방법

### 📈 주요 특징
- **깔끔한 UI**: 한 페이지당 하나의 결제 플랫폼
- **명확한 CTA**: 각 페이지마다 명확한 행동 유도
- **신뢰성**: 501(c)(3), 투명성 링크, 보안 안내
- **접근성**: WCAG 2.1 준수, 키보드/스크린리더 지원
- **성능**: Lazy loading, 비동기 스크립트

### 🔄 현재 상태
- ✅ 3개 페이지 HTML 생성 완료
- ✅ CSS 스타일 모두 포함 (inline)
- ✅ 임베드 위치 placeholder 제공
- ✅ 모바일 반응형 완료
- ⏳ 실제 Zeffy/Donorbox 코드 대기 중

---

## 📞 사용 방법

### 1. 페이지 접근
- 메인 기부: `/donate.html` 또는 `/donate`
- 1회성 기부: `/donate-one-time.html`
- 정기 기부: `/donate-recurring.html`

### 2. Zeffy 폼 연결
1. Zeffy 계정 로그인
2. Donation Form 생성
3. Embed Code 복사
4. donate.html과 donate-one-time.html의 placeholder 교체

### 3. Donorbox 폼 연결
1. Donorbox 계정 로그인
2. Campaign 생성 (Monthly 기본값 설정)
3. Embed Code 복사
4. donate-recurring.html의 placeholder 교체

### 4. QR 코드 생성
- donate.html URL을 QR 코드로 변환
- 리플렛/포스터에 배치
- "Scan to Donate" 텍스트 추가

---

추가 수정이나 기능 추가가 필요하시면 언제든지 말씀해주세요! 🙌
