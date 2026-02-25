# 미션, 비전, 가치 분석 및 중복 내용 개선 보고서

**Date**: 2026-02-25  
**Task**: 육체적/정신적 지원 내용 확인 및 About vs What We Believe 페이지 중복 내용 구분

---

## ✅ 1. 육체적/정신적 지원 내용 확인 결과

### about.html (소개 메뉴)
✅ **육체적/정신적 지원 내용 이미 포함됨**

#### 포함 위치:
1. **Chairman's Message** (Line 209)
   > "We provide not only physical support—such as food, medical care, and educational resources—but also emotional and psychological support to help individuals overcome trauma and build resilience."

2. **Mission Statement** (Line 245)
   > "To support vulnerable communities worldwide by providing both **physical support** (education, healthcare, nutrition, shelter) and **emotional/psychological support**, empowering individuals to overcome challenges and build sustainable, dignified lives."

3. **Core Values** (Line 261)
   > "**Holistic Support (Physical & Mental)**"

---

### what-we-believe.html
✅ **육체적/정신적 지원 내용 이미 포함됨**

#### 포함 위치:
1. **Core Belief Section** (Line 516)
   > "Our approach addresses not only **physical needs**—such as food, shelter, education, and healthcare—but also **emotional and psychological well-being**, recognizing that true development requires healing of both body and spirit."

2. **Mission Statement** (Line 539)
   > "To support vulnerable communities worldwide by providing both **physical support** (education, healthcare, nutrition, shelter) and **emotional/psychological support**, empowering individuals to overcome challenges and build sustainable, dignified lives."

3. **Core Values** (Line 574)
   > "**Holistic Support** — We care for both **physical and mental/emotional well-being**"

4. **Guiding Principles - Holistic Care** (Line 622)
   > "We address **physical, emotional, and psychological needs** because true well-being requires healing of body and spirit."

---

## 🔄 2. 중복 내용 분석

### 중복되는 주요 섹션

| 섹션 | about.html | what-we-believe.html | 중복도 |
|------|-----------|---------------------|-------|
| **Mission Statement** | Line 245 | Line 539 | 🔴 100% 동일 |
| **Vision Statement** | Line 252 | Line 555 | 🔴 100% 동일 |
| **Core Values** | Lines 259-265 | Lines 572-578 | 🔴 95% 동일 |
| **육체적/정신적 지원 강조** | Line 209, 245, 261 | Lines 516, 539, 574, 622 | 🟡 개념 반복 |
| **자립 강조 (Self-reliance)** | Line 211 | Line 516 | 🟡 철학 반복 |

---

## 📊 현재 페이지 구조 비교

### about.html (소개 페이지)
```
1. Page Header (About Good People International USA)
2. Chairman's Message
   - 육체적/정신적 지원 언급
   - 자립 강조
3. Who We Are (조직 소개)
4. Mission, Vision, Values (간단한 카드)
5. Our Approach (4단계 프로세스)
6. Impact Statistics
7. What Sets Us Apart (차별화 요소)
8. CTA - View Our Programs
```

### what-we-believe.html (철학/가치관 페이지)
```
1. Page Header (What We Believe)
2. Core Belief (핵심 신념)
   - 육체적/정신적 지원 강조
   - 자립과 커뮤니티 기반 개발
3. Mission, Vision, Values (상세 설명)
4. Guiding Principles (6개 원칙)
   - Holistic Care 포함
5. CTA - View Our Programs
```

---

## 🎯 3. 문제점 및 개선 방안

### 현재 문제점

1. **Mission/Vision/Values 완전 중복**
   - 두 페이지에서 동일한 텍스트가 반복됨
   - 사용자 경험 저해 (같은 내용을 두 번 읽게 됨)

2. **메시지 반복**
   - "육체적/정신적 지원" 메시지가 여러 곳에서 반복
   - "자립 강조" 철학이 중복

3. **페이지 목적 불명확**
   - about.html과 what-we-believe.html의 차별화가 부족
   - 방문자가 어느 페이지를 봐야 할지 혼란

---

## ✨ 4. 제안하는 개선 방안

### 방안 A: 페이지 역할 명확화 (✅ 추천)

#### about.html (소개 페이지)
**목적**: 조직에 대한 **전반적인 소개**
- ✅ 유지: Chairman's Message
- ✅ 유지: Who We Are
- ✅ **간소화**: Mission/Vision/Values를 **한 줄 요약** 형태로 축소
  - Mission: 한 문장
  - Vision: 한 문장
  - Values: 핵심 5가지만 나열
- ✅ 유지: Our Approach
- ✅ 유지: Impact Statistics
- ✅ 유지: What Sets Us Apart
- ➕ **추가**: "자세한 내용은 What We Believe 페이지 참조" 링크

#### what-we-believe.html (철학 페이지)
**목적**: 조직의 **철학과 가치관 심층 설명**
- ✅ 유지: Core Belief (핵심 신념)
- ✅ 유지: Mission/Vision/Values (상세 설명 + 리스트)
- ✅ 유지: Guiding Principles (6개 원칙)
- ✅ 강조: 육체적/정신적 지원의 중요성 (더 깊이 있게)
- ✅ 강조: 자립과 지속가능성 철학

---

### 방안 B: Mission/Vision/Values 통합

- about.html에서 Mission/Vision/Values 섹션 완전 삭제
- what-we-believe.html에만 상세한 MVV 유지
- about.html에서는 "Learn more about our mission, vision, and values" 버튼으로 연결

---

## 📝 5. 추천 변경 사항 (방안 A 기준)

### about.html 변경

**현재 Mission 섹션 (245줄):**
```html
<h3>Our Mission</h3>
<p>To support vulnerable communities worldwide by providing both physical support 
(education, healthcare, nutrition, shelter) and emotional/psychological support, 
empowering individuals to overcome challenges and build sustainable, dignified lives.</p>
```

**변경 후 (간결한 버전):**
```html
<h3>Our Mission</h3>
<p>Empowering vulnerable communities worldwide through holistic support—addressing 
physical needs and emotional well-being to build sustainable, dignified lives.</p>
<a href="what-we-believe.html" class="learn-more-link">Learn more about our mission →</a>
```

---

### what-we-believe.html 변경

**유지 (상세 버전):**
```html
<h3>Our Mission</h3>
<p>To support vulnerable communities worldwide by providing both <strong>physical support</strong> 
(education, healthcare, nutrition, shelter) and <strong>emotional/psychological support</strong>, 
empowering individuals to overcome challenges and build sustainable, dignified lives.</p>
<ul>
    <li>Address immediate humanitarian needs</li>
    <li>Build long-term community capacity</li>
    <li>Provide holistic care for body and mind</li>
    <li>Partner with local leaders and organizations</li>
    <li>Create sustainable solutions that endure</li>
</ul>
```

---

## 🎨 6. 시각적 차별화 제안

### about.html
- **스타일**: 간결한 카드 형식 (현재 유지)
- **내용**: 요약/개요 수준
- **CTA**: "View Our Programs" + "Learn About Our Values" (what-we-believe.html 링크)

### what-we-believe.html
- **스타일**: 상세한 설명 + 리스트 (현재 유지)
- **내용**: 철학 심층 설명
- **CTA**: "View Our Programs" (현재 유지)

---

## ✅ 7. 결론

### 현재 상태
✅ **육체적/정신적 지원 내용**: 두 페이지 모두 포함됨 (추가 작업 불필요)

### 중복 문제
🔴 **Mission/Vision/Values**: 100% 중복 (개선 필요)
🟡 **핵심 메시지**: 반복적 강조 (적절한 수준)

### 권장 조치
1. ✅ **about.html**: Mission/Vision/Values를 간결한 요약 버전으로 변경
2. ✅ **about.html**: "Learn more" 링크를 what-we-believe.html로 추가
3. ✅ **what-we-believe.html**: 현재 상세 버전 유지 (변경 없음)

---

## 📊 작업 우선순위

| 우선순위 | 작업 | 예상 시간 | 영향도 |
|---------|------|----------|-------|
| 🔴 높음 | about.html MVV 간소화 | 30분 | 높음 |
| 🟡 중간 | "Learn more" 링크 추가 | 10분 | 중간 |
| 🟢 낮음 | 페이지 간 상호참조 링크 | 15분 | 낮음 |

---

**Report Generated**: 2026-02-25  
**Status**: ✅ Analysis completed - Awaiting approval for implementation
