# MS.HS URL 단축 사이트 배포 스크립트 (PowerShell)

Write-Host "======================================" -ForegroundColor Cyan
Write-Host "  MS.HS URL 단축 사이트 배포 스크립트" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

# 1. Git 저장소 초기화
Write-Host "📦 Git 저장소 초기화 중..." -ForegroundColor Yellow
git init

# 2. 모든 파일 추가
Write-Host "📄 파일 추가 중..." -ForegroundColor Yellow
git add .

# 3. 첫 커밋
Write-Host "💾 커밋 생성 중..." -ForegroundColor Yellow
git commit -m "✨ Initial commit: URL shortener with QR code generator"

# 4. 브랜치 이름을 main으로 변경
Write-Host "🌿 브랜치를 main으로 설정 중..." -ForegroundColor Yellow
git branch -M main

# 5. GitHub 원격 저장소 추가 안내
Write-Host ""
Write-Host "⚠️  다음 단계:" -ForegroundColor Red
Write-Host "   1. GitHub에서 새 저장소를 생성하세요" -ForegroundColor White
Write-Host "   2. 아래 명령어의 <사용자명>과 <저장소명>을 변경하여 실행하세요" -ForegroundColor White
Write-Host ""
Write-Host "=========================================" -ForegroundColor Green
Write-Host "git remote add origin https://github.com/<사용자명>/<저장소명>.git" -ForegroundColor White
Write-Host "git push -u origin main" -ForegroundColor White
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""
Write-Host "💡 GitHub Pages 활성화:" -ForegroundColor Magenta
Write-Host "   1. GitHub 저장소 > Settings > Pages" -ForegroundColor White
Write-Host "   2. Source: main 브랜치 선택" -ForegroundColor White
Write-Host "   3. Save 클릭" -ForegroundColor White
Write-Host ""
Write-Host "🎉 완료 후 https://<사용자명>.github.io/<저장소명>/ 에서 확인하세요!" -ForegroundColor Green
Write-Host ""

# 사용자에게 원격 저장소 URL 입력 받기 (선택사항)
Write-Host "----------------------------------------" -ForegroundColor Cyan
$response = Read-Host "지금 GitHub 저장소 URL을 입력하시겠습니까? (y/n)"

if ($response -eq 'y' -or $response -eq 'Y') {
    $repoUrl = Read-Host "GitHub 저장소 URL을 입력하세요 (예: https://github.com/사용자명/저장소명.git)"
    
    if ($repoUrl) {
        Write-Host "🔗 원격 저장소 추가 중..." -ForegroundColor Yellow
        git remote add origin $repoUrl
        
        Write-Host "🚀 GitHub에 푸시 중..." -ForegroundColor Yellow
        git push -u origin main
        
        Write-Host ""
        Write-Host "✅ 배포 완료!" -ForegroundColor Green
        Write-Host "💡 GitHub Pages를 활성화하는 것을 잊지 마세요!" -ForegroundColor Magenta
    }
} else {
    Write-Host "👍 나중에 수동으로 푸시하세요!" -ForegroundColor Yellow
}
