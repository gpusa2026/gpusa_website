# 🎬 Cloudflare Pages - 영상 파일 업로드 가이드

## ✅ Cloudflare Pages 사용자를 위한 간단한 업로드 방법

---

## 🚀 **방법 1: Cloudflare Dashboard에서 직접 배포 (가장 쉬움)**

### **Step 1: 프로젝트 다운로드**
1. 현재 Publish 탭에서 프로젝트 배포
2. 배포된 모든 파일을 로컬 컴퓨터에 다운로드

### **Step 2: 영상 파일 추가**
1. 로컬 폴더에 `videos/` 폴더 생성
2. 다음 3개 파일을 `videos/` 폴더에 복사:
   - `gp_promotion_20th.mp4` (84 MB)
   - `patrick-story.mp4` (46 MB)
   - `gp-main-promo.mp4` (54 MB)

### **Step 3: Cloudflare에 재배포**
1. https://dash.cloudflare.com/ 로그인
2. **Pages** 메뉴 클릭
3. **goodpeopleusa** 프로젝트 선택
4. **Create deployment** 버튼 클릭
5. **전체 폴더**(영상 포함)를 드래그 앤 드롭
6. **Deploy** 클릭

✅ 완료! 영상이 자동으로 업로드됩니다.

---

## 🎯 **방법 2: Cloudflare Wrangler CLI 사용 (고급)**

```bash
# Wrangler 설치
npm install -g wrangler

# Cloudflare 로그인
wrangler login

# 프로젝트 폴더로 이동
cd goodpeopleusa

# 배포
wrangler pages deploy ./
```

---

## 💡 **방법 3: Git/GitHub 연동 (개발자용)**

Cloudflare Pages는 GitHub와 연동하면 자동 배포됩니다:

### **Step 1: GitHub Repository 생성**
1. https://github.com/ 로그인
2. 새 Repository 생성 (예: goodpeopleusa-website)

### **Step 2: 프로젝트 업로드**
```bash
git init
git add .
git commit -m "Add video showcase section"
git branch -M main
git remote add origin https://github.com/yourusername/goodpeopleusa-website.git
git push -u origin main
```

### **Step 3: Cloudflare Pages 연동**
1. Cloudflare Dashboard → Pages
2. **Connect to Git** 클릭
3. GitHub repository 선택
4. **Begin setup** 클릭

이후 GitHub에 파일을 push하면 자동으로 배포됩니다.

---

## ⚠️ **중요: Cloudflare Pages 제한사항**

- **최대 파일 크기**: 25 MB per file
- **총 프로젝트 크기**: 25 MB (Free plan)

**문제:** 영상 파일이 너무 큽니다!
- gp_promotion_20th.mp4: 84 MB ❌
- patrick-story.mp4: 46 MB ❌
- gp-main-promo.mp4: 54 MB ❌

---

## 🔧 **해결책: Cloudflare Stream 또는 외부 호스팅 사용**

### **옵션 A: Cloudflare Stream (유료, 추천)**
Cloudflare의 비디오 스트리밍 서비스 사용:

1. Cloudflare Dashboard → Stream
2. 영상 업로드
3. 제공된 URL로 HTML 수정

**장점:**
- ✅ 빠른 로딩 속도
- ✅ 자동 최적화
- ✅ 대용량 지원

**비용:**
- $1 per 1,000 minutes delivered
- $5 per 1,000 minutes stored

### **옵션 B: YouTube 비공개 업로드 (무료)**

1. YouTube에 영상을 **비공개(Unlisted)** 로 업로드
2. 각 영상의 embed 코드 복사
3. HTML에서 `<video>` 태그를 `<iframe>`으로 변경

**예시:**
```html
<!-- 기존 -->
<video controls>
  <source src="videos/gp_promotion_20th.mp4" type="video/mp4">
</video>

<!-- 변경 후 -->
<iframe 
  width="100%" 
  height="400" 
  src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
  frameborder="0" 
  allowfullscreen>
</iframe>
```

### **옵션 C: Vimeo (무료/유료)**

Vimeo에 업로드 후 embed 코드 사용:
- 무료 플랜: 주당 500MB 업로드
- Plus 플랜: $7/월, 5GB/주

### **옵션 D: AWS S3 + CloudFront (저렴)**

대용량 파일 호스팅용:
1. AWS S3 버킷 생성
2. 영상 업로드
3. CloudFront로 CDN 설정
4. 공개 URL로 HTML 수정

**예상 비용:** 월 $1-5

---

## 🎯 **추천 방법**

**조직 규모/예산에 따라:**

| 상황 | 추천 방법 | 비용 |
|-----|----------|------|
| **빠르고 쉽게** | YouTube Unlisted | 무료 |
| **전문적 품질** | Cloudflare Stream | $5-20/월 |
| **완전 통제** | AWS S3 + CloudFront | $1-5/월 |
| **Vimeo 선호** | Vimeo Plus | $7/월 |

---

## 📋 **다음 단계**

어떤 방법을 선택하시겠습니까?

1. **YouTube 사용** → 영상을 YouTube에 업로드하고 embed 코드로 변경
2. **Cloudflare Stream** → 유료 서비스이지만 최고 품질
3. **AWS S3** → 저렴하고 유연한 솔루션

선택하시면 해당 방법에 맞게 HTML 코드를 수정해드리겠습니다!

---

**작성일:** 2026-02-16  
**대상:** Cloudflare Pages 사용자
