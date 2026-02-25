# 🚨 긴급: 메뉴 번역 키 표시 문제 해결 방법

## 문제 증상
웹사이트에서 메뉴 항목이 다음과 같이 표시됩니다:
- `nav.introduction`
- `nav.greeting`
- `nav.ourHistory`
- `nav.whatWeBelieve`

그리고 페이지 본문에도 다음과 같은 번역 키가 표시됩니다:
- `introduction.hero.title`
- `introduction.missionStatement.title`

## 원인
**브라우저 캐시**가 오래된 JavaScript 파일(i18n.js)을 사용하고 있어서 최신 번역이 적용되지 않습니다.

## ✅ 해결 방법

### 방법 1: 강제 새로고침 (가장 빠름)

#### Windows/Linux:
```
Ctrl + F5
```
또는
```
Ctrl + Shift + R
```

#### Mac:
```
Cmd + Shift + R
```

### 방법 2: 전체 캐시 삭제

#### Chrome/Edge:
1. `Ctrl + Shift + Delete` (Windows) 또는 `Cmd + Shift + Delete` (Mac)
2. "시간 범위" → **전체 기간** 선택
3. "캐시된 이미지 및 파일" 체크
4. "데이터 삭제" 클릭
5. 페이지 새로고침

#### Firefox:
1. `Ctrl + Shift + Delete` (Windows) 또는 `Cmd + Shift + Delete` (Mac)
2. "시간 범위" → **전체** 선택
3. "캐시" 체크
4. "지금 삭제" 클릭
5. 페이지 새로고침

#### Safari:
1. `Cmd + Option + E` (Mac)
2. 또는 메뉴 → 개발 → "캐시 비우기"
3. 페이지 새로고침

### 방법 3: 시크릿/프라이빗 모드 (테스트용)

캐시 없이 깨끗한 상태로 확인:

#### Chrome/Edge:
```
Ctrl + Shift + N (Windows)
Cmd + Shift + N (Mac)
```

#### Firefox:
```
Ctrl + Shift + P (Windows)
Cmd + Shift + P (Mac)
```

#### Safari:
```
Cmd + Shift + N (Mac)
```

## 🎯 확인 사항

캐시를 삭제한 후 다음을 확인하세요:

### ✅ 정상적으로 표시되어야 하는 메뉴:
```
About ▼
├── Introduction
├── Greeting
├── Our History
├── What We Believe
├── Where We Work
└── Financial Accountability
```

### ✅ Introduction 페이지 내용:
- 제목: "Welcome to Good People International USA"
- 미션 섹션: "예수 그리스도의 사랑으로 행복한 세상을 만듭니다"
- Vision & Mission 섹션 정상 표시
- Core Values 카드 6개 (3×2 그리드)

## 🔧 개발자 도구로 확인 (고급)

1. `F12` 키를 눌러 개발자 도구 열기
2. **Network** 탭 클릭
3. **Disable cache** 체크박스 선택
4. 페이지 새로고침 (`F5`)
5. `i18n.js` 파일 확인:
   - Status: `200 OK`
   - Size: `~50 KB`
   - Type: `application/javascript`

## 📊 버전 정보

현재 배포된 버전:
- **i18n.js**: v2.2.0 (2026-02-22)
- **업데이트 내용**: 메뉴 텍스트 표시 수정, 모든 번역 키 정상 작동

## 🚀 Cloudflare Pages 캐시 삭제 (관리자용)

웹사이트 관리자는 Cloudflare에서도 캐시를 삭제해야 합니다:

1. Cloudflare 대시보드 로그인
2. **Caching** → **Configuration** 클릭
3. **Purge Everything** 버튼 클릭
4. 확인 후 삭제
5. 2-3분 대기 후 테스트

## 💡 추가 팁

### 개발 중 캐시 문제 방지:
1. 브라우저 개발자 도구 열기 (`F12`)
2. **Network** 탭에서 **Disable cache** 활성화
3. 개발자 도구를 열어둔 상태에서 작업

### 배포 후 사용자에게 안내:
```
웹사이트가 업데이트되었습니다!
최신 버전을 보려면 Ctrl+F5 (Mac: Cmd+Shift+R)를 눌러주세요.
```

## 📞 여전히 문제가 있나요?

위 방법을 모두 시도했는데도 문제가 해결되지 않으면:

1. 사용 중인 브라우저와 버전 확인
2. 다른 브라우저에서 테스트
3. VPN 사용 중이면 끄고 테스트
4. 모바일 기기에서 테스트

---

**작성일**: 2026-02-22  
**파일 버전**: 1.0
