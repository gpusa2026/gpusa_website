# 🎬 영상 파일 업로드 가이드

## ⚠️ 중요: 영상 파일을 반드시 업로드해야 합니다!

현재 Video Showcase 섹션이 완벽하게 구현되어 있지만, 
**실제 영상 파일**은 사이트 배포 후 직접 업로드해야 합니다.

---

## 📂 업로드할 파일 목록

다음 3개 영상 파일을 `/videos/` 폴더에 업로드하세요:

### 1. **gp_promotion_20th.mp4**
- 파일 크기: 84 MB
- 내용: Good People International 20주년 기념 영상
- 다운로드: [여기서 받으세요](https://www.genspark.ai/api/files/s/ctZP2Qdb)

### 2. **patrick-story.mp4**
- 파일 크기: 46 MB
- 원본 파일명: "12살, 패트릭이 짊어진 무게.mp4"
- 내용: 패트릭의 감동적인 스토리
- 다운로드: [여기서 받으세요](https://www.genspark.ai/api/files/s/Oz3GpD8d)

### 3. **gp-main-promo.mp4**
- 파일 크기: 54 MB
- 내용: Good People USA 메인 프로모션 영상
- 다운로드: [여기서 받으세요](https://www.genspark.ai/api/files/s/fBlNhRoo)

---

## 🚀 업로드 방법

### **방법 1: cPanel 파일 매니저 (가장 쉬움)**

1. cPanel에 로그인
2. **File Manager** 클릭
3. `public_html/videos/` 폴더로 이동
4. **Upload** 버튼 클릭
5. 위 3개 파일을 선택해서 업로드

### **방법 2: FTP 클라이언트 (FileZilla 등)**

1. FTP 클라이언트 실행 (예: FileZilla)
2. 호스팅 서버에 접속
   - Host: your-ftp-host.com
   - Username: your-username
   - Password: your-password
3. `/public_html/videos/` 폴더로 이동
4. 로컬에서 3개 파일을 드래그하여 업로드

### **방법 3: SSH/SCP (고급 사용자)**

```bash
scp gp_promotion_20th.mp4 user@yourhost.com:/path/to/public_html/videos/
scp patrick-story.mp4 user@yourhost.com:/path/to/public_html/videos/
scp gp-main-promo.mp4 user@yourhost.com:/path/to/public_html/videos/
```

---

## ✅ 업로드 확인 방법

업로드 완료 후 다음 URL로 접속하여 영상이 재생되는지 확인:

1. https://goodpeopleusa.org/videos/gp_promotion_20th.mp4
2. https://goodpeopleusa.org/videos/patrick-story.mp4
3. https://goodpeopleusa.org/videos/gp-main-promo.mp4

브라우저에서 위 링크를 열었을 때 영상이 다운로드되거나 재생되면 **성공**입니다! ✅

---

## 🎯 최종 확인

모든 파일을 업로드한 후:

1. https://goodpeopleusa.org/ 메인 페이지 접속
2. 아래로 스크롤하여 **"Stories of Hope & Transformation"** 섹션 확인
3. 각 영상 카드를 클릭하여 재생 테스트

---

## ❓ 문제 해결

### 영상이 재생되지 않는 경우:

1. **파일명 확인**
   - 정확히 `gp_promotion_20th.mp4`, `patrick-story.mp4`, `gp-main-promo.mp4` 인지 확인
   - 대소문자와 하이픈(`-`) 정확히 일치해야 함

2. **파일 위치 확인**
   - 파일이 `/public_html/videos/` 폴더에 있는지 확인
   - 상위 폴더나 다른 폴더에 있으면 안 됨

3. **파일 권한 확인**
   - cPanel에서 파일 권한을 644로 설정
   - 파일을 우클릭 → Change Permissions → 644

4. **캐시 삭제**
   - 브라우저 캐시 삭제 (Ctrl+Shift+Delete)
   - 페이지 새로고침 (Ctrl+F5 또는 Cmd+Shift+R)

---

## 💡 대안: YouTube/Vimeo 사용

영상 파일 업로드가 어려운 경우, YouTube나 Vimeo에 업로드 후 
iframe으로 삽입하는 방법도 있습니다. 필요하시면 말씀해주세요!

---

## 📧 지원

문제가 계속되면:
- 호스팅 서비스 제공업체에 문의
- 또는 info@goodpeopleusa.org로 연락

---

**작성일:** 2026-02-16  
**문서 버전:** 1.0
