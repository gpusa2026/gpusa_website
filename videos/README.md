# Good People International USA - Video Files

## 📹 비디오 파일 업로드 안내

이 폴더에 아래 3개의 영상 파일을 업로드해주세요:

### 1. **gp_promotion_20th.mp4**
- **설명**: Good People International 20주년 기념 프로모션 영상
- **용도**: 조직 역사와 비전 소개
- **권장 해상도**: 1920x1080 (Full HD) 이상

### 2. **patrick-story.mp4** 
- **원본명**: "12살, 패트릭이 짊어진 무게.mp4"
- **설명**: 패트릭의 개인 스토리 (교육 프로그램 임팩트)
- **용도**: 감동적인 수혜자 스토리
- **권장 해상도**: 1920x1080 (Full HD) 이상

### 3. **gp-main-promo.mp4**
- **설명**: Good People International USA 메인 프로모션 영상
- **용도**: 전체 프로그램 소개
- **권장 해상도**: 1920x1080 (Full HD) 이상

---

## 🎬 영상 파일 업로드 방법

### 방법 1: FTP/파일 매니저 사용
1. 호스팅 서버에 FTP로 접속
2. `/videos/` 폴더로 이동
3. 위 3개 파일을 업로드

### 방법 2: cPanel 파일 매니저
1. cPanel 로그인
2. File Manager 열기
3. `public_html/videos/` 폴더 찾기
4. Upload 버튼으로 파일 업로드

### 방법 3: 임시 외부 호스팅 사용 (테스트용)
영상 파일을 YouTube, Vimeo, 또는 클라우드 스토리지에 업로드한 후,
`index.html` 파일에서 `<source src="videos/...">` 경로를 외부 URL로 변경:

```html
<!-- 예시 -->
<source src="https://your-cloud-storage.com/gp_promotion_20th.mp4" type="video/mp4">
```

---

## 📊 영상 사양 권장사항

| 항목 | 권장 값 |
|-----|--------|
| **해상도** | 1920x1080 (Full HD) |
| **비트레이트** | 5-8 Mbps |
| **프레임레이트** | 30fps 또는 60fps |
| **코덱** | H.264 (MP4) |
| **파일 크기** | 영상당 50MB 이하 권장 |
| **길이** | 1-3분 권장 |

---

## ✅ 업로드 확인

업로드 완료 후 다음 URL로 영상이 정상 재생되는지 확인:
- https://goodpeopleusa.org/videos/gp_promotion_20th.mp4
- https://goodpeopleusa.org/videos/patrick-story.mp4
- https://goodpeopleusa.org/videos/gp-main-promo.mp4

---

## 🚨 주의사항

1. **파일명 정확히 일치**: 위의 파일명과 정확히 동일하게 업로드
2. **소문자 사용**: 모든 파일명은 소문자로
3. **공백 없음**: 파일명에 공백이 있으면 안 됨 (하이픈 `-` 사용)
4. **저작권**: 사용 권한이 있는 영상만 업로드

---

## 📧 문의

영상 업로드에 문제가 있을 경우:
- 이메일: info@goodpeopleusa.org
- 호스팅 서비스 제공업체에 문의
