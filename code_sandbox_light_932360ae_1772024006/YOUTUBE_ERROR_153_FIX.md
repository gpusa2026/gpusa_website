# 🔧 YouTube 오류 153 해결 가이드

## ⚠️ 문제: "동영상 플레이어 구성 오류 (오류 153)"

이 오류는 YouTube 영상이 외부 웹사이트에 embed될 수 없도록 설정되어 있을 때 발생합니다.

---

## ✅ **해결 방법**

### **Step 1: YouTube Studio에서 설정 확인**

각 영상마다 다음 설정을 확인하세요:

#### **1️⃣ 공개 범위 설정**

1. https://studio.youtube.com/ 접속
2. **콘텐츠** 메뉴 클릭
3. 각 영상 클릭하여 편집

**영상 목록:**
- VRzoAv1w9R8 - Good People 20th Anniversary
- HhUfbXwFUIY - Patrick, 12: The Weight He Carries  
- jIJ7yQhtas8 - Creating Sustainable Change

4. **"공개 범위" 확인:**
   ```
   ✅ 공개 (Public) - 추천!
   ✅ 일부 공개 (Unlisted) - OK
   ❌ 비공개 (Private) - embed 불가!
   ```

#### **2️⃣ 퍼가기(Embed) 설정 확인**

1. 각 영상 편집 화면에서
2. **"더보기" → "고급 설정"** 클릭
3. 아래 옵션 확인:

```
☑️ 외부 사이트에서 동영상 재생 허용 (Embedding)
   → 이 옵션이 체크되어 있어야 합니다!
```

4. **저장** 클릭

#### **3️⃣ 연령 제한 해제**

연령 제한이 있으면 embed가 제한될 수 있습니다:

1. **"고급 설정"**에서
2. **"연령 제한"** 확인
3. **"아니요, 아이들 친화적입니다"** 선택

---

### **Step 2: 각 영상 직접 확인**

다음 링크로 각 영상을 직접 확인하세요:

1. **영상 1:** https://www.youtube.com/watch?v=VRzoAv1w9R8
2. **영상 2:** https://www.youtube.com/watch?v=HhUfbXwFUIY
3. **영상 3:** https://www.youtube.com/watch?v=jIJ7yQhtas8

각 영상 페이지에서:
- 영상 아래 **"공유" → "퍼가기"** 클릭
- Embed 코드가 정상적으로 표시되는지 확인
- **"더보기"** 클릭하여 옵션 확인

---

### **Step 3: 설정 변경 후 대기**

YouTube 설정을 변경한 후:
- ⏰ **5-10분 대기** (서버 동기화 시간)
- 🔄 **브라우저 캐시 삭제** (Ctrl+F5)
- 🌐 **페이지 새로고침**

---

## 🔍 **추가 확인 사항**

### **테스트 방법**

각 영상이 embed 가능한지 테스트:

1. 브라우저에서 다음 URL 직접 접속:
   ```
   https://www.youtube.com/embed/VRzoAv1w9R8
   https://www.youtube.com/embed/HhUfbXwFUIY
   https://www.youtube.com/embed/jIJ7yQhtas8
   ```

2. 영상이 정상 재생되면 → ✅ 설정 OK
3. 오류가 나면 → ❌ 아직 설정 문제 있음

---

## 📋 **체크리스트**

각 영상마다 다음 항목을 확인하세요:

**영상 1: VRzoAv1w9R8**
- [ ] 공개 범위: "공개" 또는 "일부 공개"
- [ ] 외부 사이트 재생 허용: 체크됨
- [ ] 연령 제한: 없음
- [ ] 직접 embed URL 테스트: 재생됨

**영상 2: HhUfbXwFUIY**
- [ ] 공개 범위: "공개" 또는 "일부 공개"
- [ ] 외부 사이트 재생 허용: 체크됨
- [ ] 연령 제한: 없음
- [ ] 직접 embed URL 테스트: 재생됨

**영상 3: jIJ7yQhtas8**
- [ ] 공개 범위: "공개" 또는 "일부 공개"
- [ ] 외부 사이트 재생 허용: 체크됨
- [ ] 연령 제한: 없음
- [ ] 직접 embed URL 테스트: 재생됨

---

## 💡 **자주 묻는 질문**

### Q: "일부 공개(Unlisted)"와 "공개(Public)" 중 어느 것이 좋나요?
**A:** 
- **일부 공개**: 링크를 아는 사람만 볼 수 있음 (추천)
- **공개**: YouTube 검색에 노출됨

둘 다 embed는 가능합니다!

### Q: 설정을 바꿨는데도 오류가 나요
**A:** 
1. 5-10분 대기 (YouTube 서버 동기화)
2. 브라우저 캐시 삭제
3. 시크릿/프라이빗 모드로 테스트
4. 다른 브라우저에서 테스트

### Q: 모든 설정이 맞는데도 안 돼요
**A:** 
1. YouTube 계정 확인 (이메일 인증됨?)
2. 영상 업로드 완료 확인 (처리 중 아님?)
3. 저작권 문제 확인 (경고 없음?)
4. 24시간 후 다시 시도

---

## 🎯 **최종 확인**

모든 설정이 완료되면:

1. https://www.youtube.com/embed/VRzoAv1w9R8 접속
2. 영상이 재생되는지 확인
3. 나머지 2개 영상도 동일하게 확인

✅ 모두 재생되면 성공!  
❌ 여전히 오류가 나면 YouTube 지원팀에 문의하세요.

---

## 📧 **YouTube 지원**

문제가 계속되면:
- https://support.google.com/youtube/
- "퍼가기 문제" 또는 "embed 오류" 검색

---

## 🔄 **코드 업데이트 완료**

index.html의 iframe 코드에 다음 개선사항이 적용되었습니다:

✅ `enablejsapi=1` - JavaScript API 활성화  
✅ `origin=https://goodpeopleusa.org` - 출처 명시  
✅ `rel=0` - 관련 영상 표시 최소화  
✅ `referrerpolicy` - 보안 강화  

---

**작성일:** 2026-02-16  
**문서 버전:** 1.0
