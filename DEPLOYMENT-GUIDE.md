# Good People USA - 배포 가이드

## 🚀 현재 상황 정리

### URL 구조:
1. **게시 URL** (Publish): `https://ilvfxhag.gensparkspace.com/`
   - HTML만 업로드됨
   - CSS, JS, 이미지 파일 없음
   - ❌ 정상 작동 안 함

2. **호스팅 배포 URL** (Deploy): `https://932360ae-7e9e-42b3-8782-3d51cd08b379.vip.gensparksite.com/`
   - 모든 파일 포함 (HTML, CSS, JS, 이미지)
   - ✅ 정상 작동
   - Cloudflare DNS와 연결됨

3. **커스텀 도메인**: `https://goodpeopleusa.org`
   - 호스팅 배포 URL과 연결됨
   - Cloudflare DNS 설정 필요

---

## ✅ 추천 솔루션: Cloudflare DNS 일시 중지

### Step 1: Cloudflare에서 DNS 레코드 일시 중지
1. Cloudflare 대시보드 로그인
2. **goodpeopleusa.org** 선택
3. **DNS** 메뉴로 이동
4. CNAME 레코드 2개 찾기:
   - `@` → `932360ae-7e9e-42b3-8782-3d51cd08b379.vip.gensparksite.com`
   - `www` → `932360ae-7e9e-42b3-8782-3d51cd08b379.vip.gensparksite.com`
5. 각 레코드 옆의 **Proxy status** 클릭
6. **Proxied (🟠)** → **DNS only (☁️)** 로 변경
7. 또는 레코드를 임시로 **삭제**

### Step 2: 젠스파크에서 호스팅 배포
1. "호스팅 배포" 버튼 클릭
2. "워커 재생성" 클릭 (선택사항)
3. 배포 완료 대기

### Step 3: 젠스파크 URL로 확인
```
https://932360ae-7e9e-42b3-8782-3d51cd08b379.vip.gensparksite.com/
```
- 모든 이미지, CSS, JS 정상 작동 확인
- 완벽한 테스트 가능

### Step 4: 확인 후 goodpeopleusa.org 활성화 (준비되면)
1. Cloudflare DNS 메뉴
2. CNAME 레코드 다시 추가 또는 Proxy 상태로 변경
3. `https://goodpeopleusa.org` 접속
4. 정상 작동 확인

---

## 📋 현재 상태:

- ✅ `index.html` = 원래 메인 페이지 (복구 완료)
- ✅ `index-backup.html` = 메인 페이지 백업
- ✅ `maintenance.html` = 유지보수 페이지 (필요시 사용)
- ✅ 모든 CSS, JS, 이미지 파일 정상

---

## 🎯 요약:

### 임시로 확인만 하려면:
1. ✅ Cloudflare DNS 레코드 일시 중지 (Proxy off 또는 삭제)
2. ✅ 젠스파크 "호스팅 배포" 실행
3. ✅ `https://932360ae-7e9e-42b3-8782-3d51cd08b379.vip.gensparksite.com/` 로 확인
4. ❌ `https://goodpeopleusa.org` 작동 안 함 (의도적으로)

### 실제 오픈할 때:
1. ✅ Cloudflare DNS 레코드 다시 활성화
2. ✅ `https://goodpeopleusa.org` 정상 작동

---

## ⚠️ 중요:

**"게시 (Publish)"만으로는 이미지/CSS가 작동하지 않습니다.**
**"호스팅 배포 (Deploy)"를 해야 모든 파일이 정상 작동합니다.**

따라서:
- 젠스파크 URL로 확인하려면 → **호스팅 배포 필요**
- goodpeopleusa.org 차단하려면 → **Cloudflare DNS 중지**

---

*Last Updated: 2024-02-03*
