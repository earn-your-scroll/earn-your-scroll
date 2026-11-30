// ============================================================
// Earn Your Scroll — the "watcher"
// Runs on cpa.becker.com. When the home page shows the green
// "You have finished all your tasks of the day!" banner,
// it tells the extension to flip your switch to UNLOCKED.
// ============================================================

const PHRASE = "finished all your tasks of the day";
let alreadySent = false;   // only send once per page load
let waiting = false;       // keeps checks to at most once per second

function check() {
  if (alreadySent) return;
  if (!location.pathname.startsWith("/home")) return;   // only the home page
  const pageText = (document.body ? document.body.innerText : "").toLowerCase();
  if (pageText.includes(PHRASE)) {
    alreadySent = true;
    console.log("[Earn Your Scroll] Green banner found. Unlocking...");
    chrome.runtime.sendMessage({ type: "BECKER_DONE" }, (reply) => {
      console.log("[Earn Your Scroll]", reply ? reply.text : "no reply");
    });
  }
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
