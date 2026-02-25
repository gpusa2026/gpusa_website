# 언어 드롭다운 텍스트 색상 최종 해결책

## ✅ 완료된 작업

### 1. 새로운 CSS 파일 생성
**파일**: `css/lang-dropdown-fix.css`

이 파일은 모든 다른 CSS 규칙보다 **마지막**에 로드되어 강제로 적용됩니다.

```css
/* Force black text for language dropdown */
.lang-dropdown .lang-option,
.nav-menu .lang-dropdown .lang-option,
.header .nav-menu .lang-dropdown .lang-option,
a.lang-option {
    color: #000000 !important;
    text-shadow: none !important;
    background: transparent !important;
}

/* White text on hover */
a.lang-option:hover {
    color: #ffffff !important;
}
```

### 2. HTML 파일에 추가됨
- ✅ index.html
- ✅ about.html
- ✅ donate.html
- ✅ donate-one-time.html  
- ✅ donate-recurring.html

### 3. 추가 필요한 파일들 (수동 작업 필요)
나머지 HTML 파일에 다음 라인을 추가해야 합니다:

**추가 위치**: `<link rel="stylesheet" href="css/style.css">` 바로 다음 줄

**추가할 코드**:
```html
<link rel="stylesheet" href="css/lang-dropdown-fix.css">
```

**적용할 파일 목록**:
1. programs.html
2. stories.html
3. where-we-work.html
4. financial-accountability.html
5. contact.html
6. media-kit.html
7. privacy-policy.html
8. terms-of-service.html
9. program-education.html
10. program-healthcare.html
11. program-wash.html
12. program-community-development.html
13. program-emergency-relief.html
14. program-dprk.html
15. program-domestic.html

## 🚀 배포 후 확인

1. **Publish 탭**에서 배포
2. 브라우저 **캐시 완전 삭제**
3. **시크릿 모드**에서 테스트
4. 언어 선택기 클릭 → "English"와 "한국어"가 **검정색**으로 보여야 함

## 📊 왜 이렇게 해야 하는가?

`.nav-menu a { color: white; }`가 모든 `<a>` 태그에 적용되므로, 
별도의 CSS 파일로 **마지막에 로드**하여 강제로 덮어씁니다.

---

**중요**: 나머지 15개 HTML 파일도 동일하게 수정해야 모든 페이지에서 작동합니다!
