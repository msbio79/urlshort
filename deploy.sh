#!/bin/bash

# GitHub 저장소 초기화 및 업로드 스크립트

echo "======================================"
echo "  MS.HS URL 단축 사이트 배포 스크립트"
echo "======================================"
echo ""

# 1. Git 저장소 초기화
echo "📦 Git 저장소 초기화 중..."
git init

# 2. 모든 파일 추가
echo "📄 파일 추가 중..."
git add .

# 3. 첫 커밋
echo "💾 커밋 생성 중..."
git commit -m "✨ Initial commit: URL shortener with QR code generator"

# 4. 브랜치 이름을 main으로 변경
echo "🌿 브랜치를 main으로 설정 중..."
git branch -M main

# 5. GitHub 원격 저장소 추가
echo ""
echo "⚠️  다음 명령어를 실행하기 전에:"
echo "   1. GitHub에서 새 저장소를 생성하세요"
echo "   2. 아래 명령어의 <사용자명>과 <저장소명>을 변경하세요"
echo ""
echo "========================================="
echo "git remote add origin https://github.com/<사용자명>/<저장소명>.git"
echo "git push -u origin main"
echo "========================================="
echo ""
echo "💡 GitHub Pages 활성화:"
echo "   1. GitHub 저장소 > Settings > Pages"
echo "   2. Source: main 브랜치 선택"
echo "   3. Save 클릭"
echo ""
echo "🎉 완료 후 https://<사용자명>.github.io/<저장소명>/ 에서 확인하세요!"
