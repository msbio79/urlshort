# MS.HS - URL 단축 & QR 생성 서비스 🔗

무료로 URL을 단축하고 QR 코드를 즉시 생성하는 웹 애플리케이션입니다.

![MS.HS Preview](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ 주요 기능

- 🔗 **URL 단축**: 긴 URL을 짧고 기억하기 쉬운 형태로 변환
- 🎨 **사용자 정의 코드**: 원하는 코드를 직접 지정 가능
- 📱 **QR 코드 자동 생성**: 단축 URL의 QR 코드를 즉시 생성
- 💾 **로컬 저장**: 브라우저에 링크를 안전하게 저장
- 📊 **링크 관리**: 생성한 모든 링크를 한눈에 관리
- 🎯 **원클릭 복사**: 단축 URL을 클릭 한 번으로 복사
- 📥 **QR 코드 다운로드**: PNG 형식으로 QR 코드 저장
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모두 지원

## 🚀 빠른 시작

### GitHub Pages로 배포하기

1. **저장소 생성**
   - GitHub에서 새 저장소를 생성합니다
   - 저장소 이름을 `url-shortener` 등으로 지정

2. **파일 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/사용자명/저장소명.git
   git push -u origin main
   ```

3. **GitHub Pages 활성화**
   - 저장소 Settings > Pages로 이동
   - Source를 `main` 브랜치로 설정
   - Save 클릭

4. **접속하기**
   - `https://사용자명.github.io/저장소명/` 으로 접속

### 로컬에서 실행하기

간단히 `index.html` 파일을 브라우저에서 열면 됩니다.

또는 로컬 서버를 사용하려면:

```bash
# Python 3
python -m http.server 8000

# Node.js (http-server 설치 필요)
npx http-server
```

그 후 `http://localhost:8000` 으로 접속합니다.

## 📖 사용 방법

### URL 단축하기

1. **단축하기** 탭에서 긴 URL을 입력합니다
2. (선택사항) "사용자 정의 코드 사용"을 체크하여 원하는 코드를 입력합니다
3. "단축하기" 버튼을 클릭합니다
4. 생성된 단축 URL과 QR 코드를 확인합니다

### 링크 관리하기

1. **관리** 탭으로 이동합니다
2. 저장된 모든 링크를 확인할 수 있습니다
3. 각 링크에서 다음 작업이 가능합니다:
   - 📋 복사: 단축 URL을 클립보드에 복사
   - 🔍 QR 코드: QR 코드를 모달로 확인 및 다운로드
   - 🗑️ 삭제: 링크 삭제

### 단축 URL 사용하기

생성된 단축 URL(예: `https://yoursite.github.io/url-shortener/#abc123`)을 방문하면 자동으로 원본 URL로 리디렉션됩니다.

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 
  - CSS Variables를 활용한 디자인 시스템
  - Flexbox & Grid 레이아웃
  - 부드러운 애니메이션 및 트랜지션
  - 반응형 디자인
- **JavaScript (ES6+)**:
  - 클래스 기반 아키텍처
  - LocalStorage를 활용한 데이터 영속성
  - Hash-based 라우팅
- **QRCode.js**: QR 코드 생성 라이브러리

## 📁 프로젝트 구조

```
QR사이트/
├── index.html          # 메인 HTML 파일
├── style.css          # 스타일시트
├── script.js          # 메인 JavaScript 로직
└── README.md          # 프로젝트 문서
```

## 🎨 디자인 특징

- **모던 그라디언트**: 보라색 계열의 세련된 그라디언트 사용
- **글래스모피즘**: 반투명 효과로 깊이감 표현
- **마이크로 인터랙션**: 버튼 호버, 클릭 시 부드러운 애니메이션
- **Inter 폰트**: 깔끔하고 가독성 높은 타이포그래피

## 🔒 개인정보 보호

- 모든 데이터는 브라우저의 LocalStorage에만 저장됩니다
- 서버로 데이터가 전송되지 않습니다
- 개인정보가 수집되지 않습니다

## ⚙️ 커스터마이징

### 도메인 변경

GitHub Pages로 배포하면 자동으로 해당 도메인이 사용됩니다. 커스텀 도메인을 사용하려면:

1. GitHub 저장소 Settings > Pages에서 Custom domain 설정
2. DNS 설정 업데이트

### 디자인 수정

`style.css` 파일의 CSS Variables를 수정하여 색상, 간격 등을 쉽게 변경할 수 있습니다:

```css
:root {
    --primary-500: #667eea;  /* 메인 색상 */
    --purple-500: #764ba2;   /* 보조 색상 */
    /* ... */
}
```

## 🐛 문제 해결

### QR 코드가 생성되지 않아요
- 인터넷 연결을 확인하세요 (QRCode.js 라이브러리 로드 필요)
- 브라우저 콘솔에서 에러 메시지를 확인하세요

### 링크가 저장되지 않아요
- 브라우저의 LocalStorage가 활성화되어 있는지 확인하세요
- 시크릿 모드에서는 데이터가 세션 종료 시 삭제됩니다

### 단축 URL이 작동하지 않아요
- URL이 `http://` 또는 `https://`로 시작하는지 확인하세요
- 브라우저 주소창에 전체 URL이 올바르게 입력되었는지 확인하세요

## 📝 라이선스

MIT License - 자유롭게 사용, 수정, 배포할 수 있습니다.

## 🤝 기여하기

버그 리포트, 기능 제안, Pull Request를 환영합니다!

## 📧 문의

프로젝트에 대한 문의사항이 있으시면 Issue를 생성해주세요.

---

Made with 💜 by MS.HS
