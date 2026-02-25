#!/bin/bash
# 모든 주요 HTML 페이지에 i18n 기능 추가하는 스크립트

# 대상 파일 목록
FILES=(
    "programs.html"
    "stories.html"
    "contact.html"
    "where-we-work.html"
    "media-kit.html"
    "privacy-policy.html"
    "terms-of-service.html"
    "financial-accountability.html"
)

# 각 파일에 대해:
# 1. 언어 선택기 UI 추가 (Stories & News 다음)
# 2. data-i18n 속성 추가
# 3. i18n.js 스크립트 추가
