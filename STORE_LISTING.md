# 크롬 웹스토어 등록 정보 (제출 시 복사해서 사용)

## 기본 정보

- **이름**: PageMate
- **카테고리**: 생산성 (Productivity) → 도구
- **언어**: 한국어

## 짧은 설명 (최대 132자)

```
보고 있는 웹페이지를 AI로 요약·번역하고, 페이지 내용에 대해 질문할 수 있는 어시스턴트입니다. 내 Claude API 키로 동작합니다.
```

## 자세한 설명

```
PageMate는 지금 보고 있는 웹페이지를 AI로 빠르게 이해하도록 도와주는 확장프로그램입니다.

주요 기능
📝 요약하기 — 긴 글도 3~5개 핵심 포인트로 요약
🌐 번역하기 — 한국어 페이지는 영어로, 외국어 페이지는 한국어로 번역
💬 질문하기 — 페이지 내용을 근거로 궁금한 점에 답변
🕘 최근 기록 — 최근 10개의 결과를 저장하고 다시 보기

사용 방법
1. Anthropic Console(console.anthropic.com)에서 Claude API 키를 발급받습니다.
2. 확장 아이콘을 클릭하고 설정(⚙️)에 API 키를 입력합니다.
3. 아무 웹페이지에서 버튼 하나로 요약·번역·질문을 실행합니다.

개인정보 보호
- 개발자 서버가 없으며, 어떤 데이터도 수집하지 않습니다.
- API 키와 기록은 내 브라우저에만 저장됩니다.
- 페이지 텍스트는 버튼을 누를 때만, 내 API 키로 Anthropic API에 전송됩니다.

※ 이 확장프로그램은 Anthropic Claude API 키가 필요합니다(별도 발급, 사용량에 따라 과금될 수 있음).
```

## 권한 사용 사유 (심사 폼 "Privacy practices" 탭에 입력)

| 권한 | 사유 (영어로 입력 권장) |
|---|---|
| `activeTab` | Used to access the page the user is currently viewing, only when the user clicks a button in the popup, so its text can be summarized/translated. |
| `scripting` | Used to extract the visible text content of the current page via executeScript, only on explicit user action. |
| `storage` | Used to store the user's own API key, model preference, and the last 10 results locally in the browser. |
| `host_permissions: https://api.anthropic.com/*` | Required to send the extracted page text to Anthropic's Claude API for AI processing, using the user's own API key. |

## 데이터 사용 공시 (Data usage 체크리스트)

- **Website content** (페이지 텍스트): 수집함 → 용도 "App functionality" → "제3자에게 판매하지 않음 / 승인된 용도 외 사용·전송 안 함" 모두 체크
- **Authentication information** (API 키): 로컬 저장만 하므로 "수집하지 않음"으로 처리 가능하나, 보수적으로 공시하려면 App functionality로 체크
- 나머지 항목(개인 식별 정보, 건강, 금융, 위치, 웹 기록 등): 수집하지 않음

## 개인정보처리방침 URL

PRIVACY.md를 공개 URL로 호스팅해야 합니다. 가장 쉬운 방법:
1. 이 저장소를 GitHub에 푸시
2. `https://github.com/kkumbob-note/<저장소이름>/blob/main/PRIVACY.md` 주소를 그대로 사용

## 제출 전 준비물 체크리스트

- [ ] 개발자 계정 등록 (chrome.google.com/webstore/devconsole, 1회 $5)
- [ ] 스크린샷 1~5장 (1280×800 또는 640×400) — 팝업으로 요약한 모습 캡처 권장
- [ ] 개인정보처리방침 공개 URL
- [ ] dist/pagemate-v0.1.0.zip 업로드
