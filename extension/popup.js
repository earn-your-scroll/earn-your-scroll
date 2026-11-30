const $ = (id) => document.getElementById(id);

function showStatus(reply) {
  const el = $("status");
  el.textContent = reply.text;
  el.className = reply.text === "UNLOCKED" ? "unlocked" : (reply.text === "LOCKED" ? "locked" : "");
}

async function refresh() {
  const { doneUrl, lastUnlock, lastSource } = await chrome.storage.local.get(["doneUrl", "lastUnlock", "lastSource"]);
  if (doneUrl) $("doneUrl").value = doneUrl;
  $("last").textContent = lastUnlock ? `Last unlock: ${lastUnlock} (${lastSource})` : "";
  chrome.runtime.sendMessage({ type: "GET_STATUS" }, showStatus);
}

$("save").onclick = async () => {
  const url = $("doneUrl").value.trim();
  if (!url.startsWith("https://script.google.com/") || !url.includes("action=done")) {
    $("msg").textContent = "That doesn't look like your done link. It should start with https://script.google.com/ and end with action=done.";
    return;
  }
  await chrome.storage.local.set({ doneUrl: url });
  $("msg").textContent = "Saved.";
  refresh();
};

refresh();
