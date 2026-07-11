# 📖 PageMate

현재 보고 있는 웹페이지를 AI로 **요약 · 번역**하고, 페이지 내용에 대해 **질문**할 수 있는 크롬 확장프로그램입니다.

## 기능

- **📝 요약하기** — 현재 페이지의 핵심 내용을 3~5개 포인트로 요약
- **🌐 번역하기** — 한국어 페이지는 영어로, 그 외 언어는 한국어로 번역
- **💬 질문하기** — 페이지 내용을 근거로 질문에 답변
- **최근 기록** — 최근 10개의 결과를 저장하고 다시 볼 수 있음

## 설치 방법

1. 크롬 주소창에 `chrome://extensions` 입력
2. 우측 상단 **개발자 모드** 켜기
3. **압축해제된 확장 프로그램을 로드합니다** 클릭
4. 이 프로젝트 폴더(`my-second-project`) 선택

## API 키 설정

1. [Anthropic Console](https://console.anthropic.com/)에서 API 키 발급 (`sk-ant-...`)
2. 확장 아이콘 클릭 → ⚙️ 설정 → API 키 입력 → 저장

> ⚠️ API 키는 이 브라우저의 확장 저장소(`chrome.storage.local`)에만 저장됩니다.
> 키를 다른 사람과 공유하거나 코드에 하드코딩하지 마세요.

## 구조

```
manifest.json    확장 설정 (Manifest V3)
popup.html/css   팝업 UI
popup.js         페이지 텍스트 추출, 결과 표시, 기록 관리
background.js    Claude Messages API 호출 (서비스 워커)
```

## 동작 흐름

1. 팝업에서 버튼 클릭
2. `popup.js`가 `chrome.scripting.executeScript`로 현재 탭의 본문 텍스트 추출 (최대 2만 자)
3. `background.js`가 Claude API(`/v1/messages`) 호출
4. 결과를 팝업에 표시하고 최근 기록에 저장

## 크롬 웹스토어 배포

1. `.\build.ps1` 실행 → `dist/pagemate-vX.Y.Z.zip` 생성
2. [Chrome Web Store 개발자 콘솔](https://chrome.google.com/webstore/devconsole)에서 개발자 계정 등록 (1회 $5)
3. "새 항목" → zip 업로드
4. 등록 정보는 [STORE_LISTING.md](STORE_LISTING.md)의 내용을 복사해서 입력
5. 개인정보처리방침 URL은 [PRIVACY.md](PRIVACY.md)를 GitHub 등에 공개한 주소 사용
6. 스크린샷(1280×800) 1장 이상 첨부 후 심사 제출

버전을 올릴 때는 `manifest.json`의 `version`을 수정하고 다시 `build.ps1`을 실행하면 됩니다.

## 사용 모델

- 기본: `claude-opus-4-8` (최고 품질)
- 설정에서 `claude-sonnet-5`(균형), `claude-haiku-4-5`(빠름/저렴)로 변경 가능
