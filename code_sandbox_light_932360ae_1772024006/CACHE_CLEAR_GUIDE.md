# 배포 후 메뉴가 이상하게 보이는 경우 (nav.introduction 등으로 표시)

## 문제 원인
브라우저가 이전 버전의 `i18n.js` 파일을 캐시하고 있어서, 새로운 번역이 적용되지 않았습니다.

## 해결 방법

### 방법 1: 브라우저 캐시 강제 삭제 (추천)

**Chrome / Edge:**
1. `Ctrl + Shift + Delete` (Windows) 또는 `Cmd + Shift + Delete` (Mac)
2. "캐시된 이미지 및 파일" 선택
3. "전체 기간" 선택
4. "데이터 삭제" 클릭
5. **페이지 강제 새로고침**: `Ctrl + F5` (Windows) 또는 `Cmd + Shift + R` (Mac)

**Firefox:**
1. `Ctrl + Shift + Delete` (Windows) 또는 `Cmd + Shift + Delete` (Mac)
2. "캐시" 선택
3. "지금 지우기" 클릭
4. **페이지 강제 새로고침**: `Ctrl + F5` (Windows) 또는 `Cmd + Shift + R` (Mac)

**Safari:**
1. `Cmd + Option + E` - 캐시 비우기
2. **페이지 강제 새로고침**: `Cmd + R`

### 방법 2: 시크릿/비공개 모드로 테스트

**Chrome / Edge:**
- `Ctrl + Shift + N` (Windows) 또는 `Cmd + Shift + N` (Mac)

**Firefox:**
- `Ctrl + Shift + P` (Windows) 또는 `Cmd + Shift + P` (Mac)

**Safari:**
- `Cmd + Shift + N`

시크릿 모드에서 https://goodpeopleusa.org 접속하여 메뉴가 정상적으로 표시되는지 확인

### 방법 3: DevTools에서 캐시 무효화

**Chrome / Edge:**
1. `F12` 눌러서 DevTools 열기
2. DevTools가 열린 상태에서 새로고침 버튼을 **우클릭**
3. **"캐시 비우기 및 강력 새로고침"** 선택

**Firefox:**
1. `F12` 눌러서 DevTools 열기
2. Network 탭 열기
3. "Disable Cache" 체크박스 체크
4. 페이지 새로고침 (`F5`)

## 확인 사항

캐시 삭제 후 메뉴가 다음과 같이 표시되어야 합니다:

```
About ▼
  ├─ Introduction      (✅ 정상)
  ├─ Greeting          (✅ 정상)
  ├─ Our History       (✅ 정상)
  ├─ What We Believe   (✅ 정상)
  ├─ Where We Work     (✅ 정상)
  └─ Financial Accountability  (✅ 정상)
```

**만약 여전히 다음과 같이 표시되면 캐시가 남아있는 것입니다:**
```
About ▼
  ├─ nav.introduction      (❌ 캐시 문제)
  ├─ nav.greeting          (❌ 캐시 문제)
  ├─ nav.ourHistory        (❌ 캐시 문제)
  └─ ...
```

## 기술적 해결 (완료됨)

다음 조치가 이미 완료되었습니다:
- ✅ `i18n.js` 파일에 버전 주석 추가 (v2.1.0)
- ✅ `index.html`에서 `i18n.js?v=2.1.0` 버전 쿼리 추가
- ✅ 모든 27개 페이지의 메뉴 HTML 업데이트
- ✅ 번역 키 추가 (nav.introduction, nav.greeting, nav.ourHistory, nav.whatWeBelieve)

## 배포 후 즉시 적용되는 방법

Cloudflare Pages에서 캐시를 삭제하려면:
1. Cloudflare 대시보드 로그인
2. Pages 프로젝트 선택
3. **Caching** → **Purge Everything**
4. 1-2분 대기
5. 새로고침

---

**참고**: 새 방문자는 캐시 문제가 없지만, 이전에 사이트를 방문한 사용자는 브라우저 캐시를 삭제해야 새 메뉴가 표시됩니다.
