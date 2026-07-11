# PageMate 개인정보처리방침 (Privacy Policy)

최종 수정일: 2026-07-12

PageMate("본 확장프로그램")는 사용자의 개인정보 보호를 중요하게 생각합니다. 본 문서는 확장프로그램이 어떤 데이터를 다루는지 설명합니다.

## 1. 수집하는 데이터

본 확장프로그램은 **어떠한 데이터도 개발자에게 수집·전송하지 않습니다.** 자체 서버가 없으며, 분석 도구나 광고 트래커를 사용하지 않습니다.

## 2. 처리되는 데이터

| 데이터 | 처리 방식 | 저장 위치 |
|---|---|---|
| Claude API 키 | 사용자가 직접 입력 | 사용자 브라우저의 확장 저장소(`chrome.storage.local`)에만 저장 |
| 현재 페이지의 텍스트 | 사용자가 요약/번역/질문 버튼을 누를 때만 추출 | 저장하지 않음. AI 처리를 위해 Anthropic API로 전송 |
| 요약/번역/답변 결과 | 최근 10개 기록 | 사용자 브라우저의 확장 저장소에만 저장 |

## 3. 제3자 전송

사용자가 기능을 실행할 때, 현재 페이지의 텍스트가 AI 처리를 위해 **Anthropic의 Claude API**(api.anthropic.com)로 전송됩니다. 이 전송은 사용자가 버튼을 누를 때만 발생하며, 사용자 본인의 API 키로 이루어집니다. Anthropic의 데이터 처리 정책은 [Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)를 참고하세요.

이 외의 어떤 제3자에게도 데이터가 전송되지 않습니다.

## 4. 데이터 삭제

- 최근 기록: 팝업의 🗑️ 버튼으로 즉시 삭제할 수 있습니다.
- API 키 및 모든 데이터: 확장프로그램을 삭제하면 함께 삭제됩니다.

## 5. 문의

개인정보 관련 문의: nandari76@gmail.com

---

# Privacy Policy (English)

Last updated: 2026-07-12

PageMate does **not collect or transmit any data to the developer**. There is no backend server, analytics, or ad tracking.

- **Claude API key**: entered by the user, stored only in the browser's extension storage (`chrome.storage.local`).
- **Page text**: extracted only when the user clicks Summarize/Translate/Ask, sent to Anthropic's Claude API (api.anthropic.com) for AI processing using the user's own API key. Never stored.
- **Results history**: last 10 results, stored only in the browser's extension storage. Deletable anytime via the 🗑️ button.

No data is sent to any third party other than Anthropic (see [Anthropic Privacy Policy](https://www.anthropic.com/legal/privacy)). Uninstalling the extension deletes all stored data.

Contact: nandari76@gmail.com
