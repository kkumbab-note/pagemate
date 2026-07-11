// PageMate 팝업 스크립트
// 페이지 텍스트 추출 → 백그라운드에 API 호출 요청 → 결과 표시 + 기록 저장

const MAX_PAGE_CHARS = 20000; // 페이지 텍스트 상한 (토큰 비용 관리)
const MAX_HISTORY = 10;

const el = {
  settingsPanel: document.getElementById("settingsPanel"),
  settingsToggle: document.getElementById("settingsToggle"),
  apiKey: document.getElementById("apiKey"),
  modelSelect: document.getElementById("modelSelect"),
  saveSettings: document.getElementById("saveSettings"),
  btnSummarize: document.getElementById("btnSummarize"),
  btnTranslate: document.getElementById("btnTranslate"),
  btnAsk: document.getElementById("btnAsk"),
  questionInput: document.getElementById("questionInput"),
  status: document.getElementById("status"),
  result: document.getElementById("result"),
  historyList: document.getElementById("historyList"),
  clearHistory: document.getElementById("clearHistory"),
};

const TASK_LABELS = { summarize: "요약", translate: "번역", ask: "질문" };

init();

async function init() {
  const { apiKey, model } = await chrome.storage.local.get(["apiKey", "model"]);
  if (apiKey) el.apiKey.value = apiKey;
  if (model) el.modelSelect.value = model;
  if (!apiKey) el.settingsPanel.classList.remove("hidden"); // 첫 실행 시 설정 안내

  await renderHistory();

  el.settingsToggle.addEventListener("click", () =>
    el.settingsPanel.classList.toggle("hidden")
  );
  el.saveSettings.addEventListener("click", saveSettings);
  el.btnSummarize.addEventListener("click", () => runTask("summarize"));
  el.btnTranslate.addEventListener("click", () => runTask("translate"));
  el.btnAsk.addEventListener("click", () => runTask("ask"));
  el.questionInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runTask("ask");
  });
  el.clearHistory.addEventListener("click", async () => {
    await chrome.storage.local.set({ history: [] });
    await renderHistory();
  });
}

async function saveSettings() {
  await chrome.storage.local.set({
    apiKey: el.apiKey.value.trim(),
    model: el.modelSelect.value,
  });
  el.settingsPanel.classList.add("hidden");
  showStatus("설정이 저장되었습니다.");
  setTimeout(hideStatus, 1500);
}

async function runTask(task) {
  const question = el.questionInput.value.trim();
  if (task === "ask" && !question) {
    showStatus("질문을 입력해 주세요.", true);
    return;
  }

  const { apiKey, model } = await chrome.storage.local.get(["apiKey", "model"]);
  if (!apiKey) {
    el.settingsPanel.classList.remove("hidden");
    showStatus("먼저 Claude API 키를 설정해 주세요.", true);
    return;
  }

  setBusy(true);
  el.result.classList.add("hidden");
  showStatus(`${TASK_LABELS[task]} 중입니다... (수 초 걸릴 수 있어요)`);

  try {
    const tab = await getActiveTab();
    const pageText = await extractPageText(tab);

    const response = await chrome.runtime.sendMessage({
      type: "callClaude",
      task,
      pageText,
      question,
      apiKey,
      model,
    });

    if (!response?.ok) {
      throw new Error(response?.error || "알 수 없는 오류가 발생했습니다.");
    }

    hideStatus();
    el.result.textContent = response.text;
    el.result.classList.remove("hidden");

    await saveHistory({
      task,
      title: tab.title || tab.url,
      url: tab.url,
      result: response.text,
      time: Date.now(),
    });
    await renderHistory();
  } catch (err) {
    showStatus(err.message, true);
  } finally {
    setBusy(false);
  }
}

async function getActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) throw new Error("활성 탭을 찾을 수 없습니다.");
  return tab;
}

async function extractPageText(tab) {
  if (!/^https?:/.test(tab.url || "")) {
    throw new Error("이 페이지에서는 사용할 수 없습니다. 일반 웹페이지에서 실행해 주세요.");
  }

  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      // 본문 우선, 없으면 body 전체 텍스트
      const main = document.querySelector("article, main, [role='main']");
      const text = (main || document.body).innerText || "";
      return text.replace(/\n{3,}/g, "\n\n").trim();
    },
  });

  if (!result) throw new Error("페이지에서 텍스트를 추출하지 못했습니다.");
  return result.length > MAX_PAGE_CHARS
    ? result.slice(0, MAX_PAGE_CHARS) + "\n\n...(이하 생략)"
    : result;
}

async function saveHistory(entry) {
  const { history = [] } = await chrome.storage.local.get("history");
  history.unshift(entry);
  await chrome.storage.local.set({ history: history.slice(0, MAX_HISTORY) });
}

async function renderHistory() {
  const { history = [] } = await chrome.storage.local.get("history");
  el.historyList.innerHTML = "";

  if (history.length === 0) {
    const li = document.createElement("li");
    li.textContent = "아직 기록이 없습니다.";
    li.style.cursor = "default";
    el.historyList.appendChild(li);
    return;
  }

  for (const item of history) {
    const li = document.createElement("li");

    const title = document.createElement("div");
    title.className = "item-title";
    title.textContent = `[${TASK_LABELS[item.task] ?? item.task}] ${item.title}`;

    const meta = document.createElement("div");
    meta.className = "item-meta";
    meta.textContent = new Date(item.time).toLocaleString("ko-KR");

    li.append(title, meta);
    li.addEventListener("click", () => {
      el.result.textContent = item.result;
      el.result.classList.remove("hidden");
      hideStatus();
    });
    el.historyList.appendChild(li);
  }
}

function setBusy(busy) {
  for (const btn of [el.btnSummarize, el.btnTranslate, el.btnAsk]) {
    btn.disabled = busy;
  }
}

function showStatus(message, isError = false) {
  el.status.textContent = message;
  el.status.classList.toggle("error", isError);
  el.status.classList.remove("hidden");
}

function hideStatus() {
  el.status.classList.add("hidden");
}
