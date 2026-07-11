// PageMate 백그라운드 서비스 워커
// 팝업에서 받은 요청으로 Claude Messages API를 호출한다.

const API_URL = "https://api.anthropic.com/v1/messages";

const TASK_PROMPTS = {
  summarize: {
    system:
      "당신은 웹페이지 내용을 요약하는 어시스턴트입니다. " +
      "핵심 내용을 한국어로 3~5개의 불릿 포인트로 요약하세요. " +
      "각 포인트는 한두 문장으로 간결하게 쓰고, 마지막에 한 줄 총평을 덧붙이세요.",
    buildUser: (pageText) => `다음 웹페이지 내용을 요약해줘.\n\n${pageText}`,
  },
  translate: {
    system:
      "당신은 번역 어시스턴트입니다. 주어진 웹페이지 본문이 한국어면 자연스러운 영어로, " +
      "그 외 언어면 자연스러운 한국어로 번역하세요. " +
      "메뉴·광고 같은 부수적인 텍스트는 건너뛰고 본문 위주로 번역하고, 번역문만 출력하세요.",
    buildUser: (pageText) => `다음 웹페이지 본문을 번역해줘.\n\n${pageText}`,
  },
  ask: {
    system:
      "당신은 웹페이지 내용에 대한 질문에 답하는 어시스턴트입니다. " +
      "제공된 페이지 내용을 근거로 한국어로 답하세요. " +
      "페이지에 없는 내용이면 없다고 말한 뒤, 아는 범위에서 보충 설명하세요.",
    buildUser: (pageText, question) =>
      `웹페이지 내용:\n${pageText}\n\n질문: ${question}`,
  },
};

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type !== "callClaude") return;

  callClaude(message)
    .then((text) => sendResponse({ ok: true, text }))
    .catch((err) => sendResponse({ ok: false, error: err.message }));

  return true; // 비동기 sendResponse 사용
});

async function callClaude({ task, pageText, question, apiKey, model }) {
  if (!apiKey) {
    throw new Error("API 키가 없습니다. ⚙️ 설정에서 Claude API 키를 입력해 주세요.");
  }

  const prompt = TASK_PROMPTS[task];
  if (!prompt) throw new Error(`알 수 없는 작업: ${task}`);

  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: model || "claude-opus-4-8",
      max_tokens: 8192,
      system: prompt.system,
      messages: [{ role: "user", content: prompt.buildUser(pageText, question) }],
    }),
  });

  if (!res.ok) {
    throw new Error(await describeApiError(res));
  }

  const data = await res.json();

  if (data.stop_reason === "refusal") {
    throw new Error("모델이 이 요청에 대한 응답을 거절했습니다.");
  }

  const text = data.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();

  if (!text) throw new Error("모델 응답이 비어 있습니다. 다시 시도해 주세요.");
  return text;
}

async function describeApiError(res) {
  let detail = "";
  try {
    const body = await res.json();
    detail = body?.error?.message ?? "";
  } catch {
    // JSON 파싱 실패 시 상태 코드만 사용
  }

  switch (res.status) {
    case 401:
      return "API 키가 올바르지 않습니다. 설정에서 키를 확인해 주세요.";
    case 429:
      return "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.";
    case 400:
      return `잘못된 요청입니다: ${detail}`;
    case 500:
    case 529:
      return "Claude 서버가 일시적으로 불안정합니다. 잠시 후 다시 시도해 주세요.";
    default:
      return `API 오류 (${res.status}): ${detail}`;
  }
}
