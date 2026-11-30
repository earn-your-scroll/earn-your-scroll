// ============================================================
// Earn Your Scroll — the "switch"
// A tiny Google Apps Script web app that remembers one thing:
// did you finish your study plan today? It relocks itself at midnight.
// Links: ?key=YOUR-CODE-WORD&action=status | done | reset | streak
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

  // The list of every day you've unlocked, like ["2026-11-28", "2026-11-29"]
  let days = loadDays(store);

  if (action === "done") {
    store.setProperty("unlockedDate", today);
    if (days.indexOf(today) === -1) days.push(today);
    saveDays(store, days);
  } else if (action === "reset") {
    store.deleteProperty("unlockedDate");
    // Take today back out of the list too, so the streak matches
    days = removeDay(days, today);
    saveDays(store, days);
  }

  // New in v1.3: ?action=streak answers with just a number, like 5
  if (action === "streak") {
    return reply(String(countStreak(days, today)));
  }

  const unlockedDate = store.getProperty("unlockedDate");
  if (unlockedDate === today) {
    return reply("UNLOCKED");
  }
  return reply("LOCKED");
}

// ---------- Streak helpers (new in v1.3) ----------

// Reads the saved list of unlocked days.
// The first time this runs, it starts the list with today's unlock if there is one.
function loadDays(store) {
  const saved = store.getProperty("unlockedDays");
  if (saved) return saved.split(",");
  const last = store.getProperty("unlockedDate");
  return last ? [last] : [];
}

// Saves the list, keeping only the most recent 400 days so it never gets too big.
function saveDays(store, days) {
  days.sort();
  if (days.length > 400) days = days.slice(days.length - 400);
  store.setProperty("unlockedDays", days.join(","));
}

// Returns the list without one date
function removeDay(days, day) {
  const kept = [];
  for (let i = 0; i < days.length; i++) {
    if (days[i] !== day) kept.push(days[i]);
  }
  return kept;
}

// Counts days in a row you've unlocked.
// If today isn't unlocked yet, the streak still counts up through yesterday,
// so it doesn't drop to 0 every morning before you study.
function countStreak(days, today) {
  let day = today;
  if (days.indexOf(day) === -1) day = shiftDay(today, -1);
  let count = 0;
  while (days.indexOf(day) !== -1) {
    count++;
    day = shiftDay(day, -1);
  }
  return count;
}

// Moves a date like "2026-11-30" forward or back by n days
function shiftDay(ymd, n) {
  const d = new Date(ymd + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return Utilities.formatDate(d, "UTC", "yyyy-MM-dd");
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
