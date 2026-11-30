// ============================================================
// Earn Your Scroll — the "switch"
// A tiny Google Apps Script web app that remembers one thing:
// did you finish your study plan today? It relocks itself at midnight.
// Links: ?key=YOUR-CODE-WORD&action=status | done | reset
// (Backup: ?action=emergency shows a basic "Go study" page.)
// ============================================================

// Change CHANGE-ME to your own secret code word. Letters and numbers only.
// Don't share it, and don't change it once your links are set up.
const SECRET = "CHANGE-ME";

// The time zone used to decide what "today" is (Austin = Central time).
const TIME_ZONE = "America/Chicago";

function doGet(e) {
  const key = e.parameter.key;
  const action = e.parameter.action || "status";

  // Backup emergency page. It changes nothing, so it doesn't need the code word.
  if (action === "emergency") {
    return emergencyPage();
  }

  // If the code word is wrong, do nothing.
  if (key !== SECRET) {
    return reply("WRONG KEY");
  }

  // Today's date in Central time, like 2026-11-29
  const today = Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd");
  const store = PropertiesService.getScriptProperties();

  if (action === "done") {
    store.setProperty("unlockedDate", today);
  } else if (action === "reset") {
    store.deleteProperty("unlockedDate");
  }

  const unlockedDate = store.getProperty("unlockedDate");
  if (unlockedDate === today) {
    return reply("UNLOCKED");
  }
  return reply("LOCKED");
}

// Sends back a plain word like UNLOCKED or LOCKED
function reply(text) {
  return ContentService.createTextOutput(text);
}

// The emergency page: big text, no buttons. Just go study.
function emergencyPage() {
  const html = `
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { margin:0; min-height:100vh; display:flex; flex-direction:column; justify-content:center;
         align-items:center; text-align:center; background:#1B2240; color:#FFFFFF;
         font-family:-apple-system, system-ui, Arial, sans-serif; padding:32px; box-sizing:border-box; }
  .small { font-size:20px; color:#C9CEE0; margin:0 0 24px; letter-spacing:0.08em; text-transform:uppercase; }
  h1 { font-size:44px; line-height:1.15; margin:0 0 28px; max-width:700px; }
  .go { font-size:64px; font-weight:800; color:#7FD4A6; margin:0; }
</style>
</head>
<body>
  <p class="small">Emergency override request received</p>
  <h1>There is no such thing as an Instagram emergency.</h1>
  <p class="go">Go study.</p>
</body>
</html>`;
  return HtmlService.createHtmlOutput(html)
    .setTitle("Nice try")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}
