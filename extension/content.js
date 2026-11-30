// ============================================================
// Earn Your Scroll — the "watcher"
// Runs on cpa.becker.com. When the home page shows the green
// "You have finished all your tasks of the day!" banner,
// it tells the extension to flip your switch to UNLOCKED.
//
// v1.3: the watcher re-arms itself whenever the banner is NOT
// on screen (you left Home, or the banner went away). Before,
// it only sent once per page load, so clicking back to Home
// without refreshing could miss the unlock.
// ============================================================

const PHRASE = "finished all your tasks of the day";
let alreadySent = false;   // true while the banner stays on screen after we've sent
let waiting = false;       // keeps checks to at most once per second

function check() {
  const onHome = location.pathname.startsWith("/home");
  const pageText = onHome && document.body ? document.body.innerText.toLowerCase() : "";
  const bannerShowing = onHome && pageText.includes(PHRASE);

  // No banner on screen? Re-arm, so the next time it shows up we send again.
  // (A Becker tab left open overnight still won't unlock the next day on its own,
  // because the old banner never went away. The user has to refresh, which
  // loads today's real agenda. That's on purpose.)
  if (!bannerShowing) {
    alreadySent = false;
    return;
  }

  // Banner is showing. Send once, then wait until it goes away again.
  if (alreadySent) return;
  alreadySent = true;
  console.log("[Earn Your Scroll] Green banner found. Unlocking...");
  chrome.runtime.sendMessage({ type: "BECKER_DONE" }, (reply) => {
    console.log("[Earn Your Scroll]", reply ? reply.text : "no reply");
  });
}

// Becker loads its page in pieces, so re-check whenever the page changes
const observer = new MutationObserver(() => {
  if (waiting) return;
  waiting = true;
  setTimeout(() => { waiting = false; check(); }, 1000);
});
observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });

// Also check every 5 seconds and once right away, as a backup
setInterval(check, 5000);
check();
