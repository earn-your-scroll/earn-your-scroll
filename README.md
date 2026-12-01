# Earn Your Scroll

Finish today's CPA study plan. Then the feed is yours.

Earn Your Scroll keeps the apps you pick (Instagram, TikTok, YouTube, anything) locked on your iPhone until you finish the day's tasks in your Becker CPA Exam Review study plan. When Becker shows "You have finished all your tasks of the day!", your apps unlock until midnight. No buttons to press.

Built by Campbell and Carson, MPA students at UT Austin.

## Get started

| | |
|---|---|
| 📖 **[Setup guide](SETUP.md)** | About 15 minutes, no coding. Starts with a prompt you can copy into your own Claude so it walks you through every step |
| 🧩 **[Chrome extension](https://chromewebstore.google.com/detail/earn-your-scroll/bijcfldgcdflbknckgmegkcljnflaiai)** | On the Chrome Web Store. It's unlisted, so use this link instead of searching |
| 📱 **[iPhone Shortcut](https://www.icloud.com/shortcuts/7e29e11a23384c7daa3bfd721877ad41)** | Installs in one tap and asks for your own switch link |

You'll need an iPhone, Google Chrome on your computer, a Becker CPA Exam Review account, and a free personal Google account.

## How it works

Three small pieces work together, and all of them are free.

1. **The switch.** A tiny web app in your own Google account that remembers one thing, whether today is unlocked. It starts every day locked and relocks itself at midnight. It also counts your study streak.
2. **The iPhone Shortcut.** Every time you open a blocked app, it asks your switch. If today isn't unlocked, it sends you to the Home Screen with a choice. **OK fine** opens Becker. **Override** opens a page that says there's no such thing as an Instagram emergency.
3. **The Chrome extension.** It watches your Becker home page. When the green "all done" banner shows up, it tells your switch to unlock today. The popup shows today's status and your streak.

A typical day goes like this. You try to open Instagram in the morning and get bounced. You study. Becker shows the banner, the extension flips your switch, and Instagram opens for the rest of the day.

## Privacy

The extension reads your Becker page only inside your browser, stores only your own switch link on your computer, and talks only to the switch in your own Google account. We don't run any servers and we collect nothing. [Full privacy policy](https://earn-your-scroll.github.io/earn-your-scroll/privacy.html).

## Built with Claude

Neither of us had written code before this. We built Earn Your Scroll with Claude as our coding partner, each of us working in our own Claude account and passing work back and forth through handoff notes and this repo.

## What's in here

| Folder or file | What it is |
|---|---|
| [`SETUP.md`](SETUP.md) | The step-by-step setup guide |
| [`extension/`](extension/) | The Chrome extension (version 1.3) |
| [`switch/`](switch/) | The Google Apps Script switch. Uses `CHANGE-ME` as the code word placeholder |
| [`docs/`](docs/) | The "Instagram emergency" page and the privacy policy, hosted with GitHub Pages |
| [`HTML/`](HTML/) | Our showcase deck. Download it and open it in Chrome. Older versions are in `HTML/archive/` |

Not affiliated with or endorsed by Becker.
