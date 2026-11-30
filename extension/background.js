// ============================================================
// Earn Your Scroll — the "messenger"
// Visits your switch's links. It first asks for the status, and
// only visits the done link if you're still LOCKED.
// ============================================================

function statusUrlFrom(doneUrl) {
  return doneUrl.replace("action=done", "action=status");
}

async function visit(url) {
  const res = await fetch(url, { redirect: "follow", cache: "no-store" });
  return (await res.text()).trim();
}

function showBadge(unlocked) {
  chrome.action.setBadgeText({ text: unlocked ? "ON" : "" });
  chrome.action.setBadgeBackgroundColor({ color: "#1a8f4a" });
}

async function getStatus() {
  const { doneUrl } = await chrome.storage.local.get("doneUrl");
  if (!doneUrl) return { ok: false, text: "No done link saved yet." };
  try {
    const text = await visit(statusUrlFrom(doneUrl));
    showBadge(text === "UNLOCKED");
    return { ok: true, text };
  } catch (e) {
    return { ok: false, text: "Couldn't reach your switch: " + e.message };
  }
}

async function unlock(source) {
  const { doneUrl } = await chrome.storage.local.get("doneUrl");
  if (!doneUrl) return { ok: false, text: "No done link saved yet. Click the extension icon to add it." };
  try {
    const current = await visit(statusUrlFrom(doneUrl));
    if (current === "UNLOCKED") { showBadge(true); return { ok: true, text: "Already UNLOCKED today." }; }
    const text = await visit(doneUrl);
    if (text === "UNLOCKED") {
      showBadge(true);
      await chrome.storage.local.set({ lastUnlock: new Date().toLocaleString(), lastSource: source });
      return { ok: true, text: "UNLOCKED" };
    }
    return { ok: false, text: "Your switch answered: " + text.slice(0, 80) };
  } catch (e) {
    return { ok: false, text: "Couldn't reach your switch: " + e.message };
  }
}

// New in v1.3: asks your switch for your study streak (a plain number like 5).
// If your switch hasn't been updated yet, it won't answer with a number,
// so the popup just hides the streak line instead of showing an error.
async function getStreak() {
  const { doneUrl } = await chrome.storage.local.get("doneUrl");
  if (!doneUrl) return { ok: false };
  try {
    const text = await visit(doneUrl.replace("action=done", "action=streak"));
    if (/^\d+$/.test(text)) return { ok: true, streak: Number(text) };
    return { ok: false };
  } catch (e) {
    return { ok: false };
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "BECKER_DONE") { unlock("Becker banner").then(sendResponse); return true; }
  if (msg.type === "GET_STATUS")  { getStatus().then(sendResponse); return true; }
  if (msg.type === "GET_STREAK")  { getStreak().then(sendResponse); return true; }
});
