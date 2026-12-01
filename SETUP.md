# Earn Your Scroll setup guide

Finish today's study plan. Then the feed is yours.

This guide sets up Earn Your Scroll from scratch. It takes about 15 minutes, and you don't need any coding experience. Every step says exactly what to click and what you should see.

## Set it up with Claude (recommended)

The smoothest way through this guide is to have your own Claude walk you through it. If you use **Claude in Chrome**, Claude can do a lot of the computer part for you, like building your switch in Google Apps Script. You'll still do the iPhone steps, any Google sign-in or permission screens, and the **Add to Chrome** button yourself.

1. Copy the prompt below (GitHub shows a copy button in its top right corner).
2. Paste it into a new chat with Claude. If Claude says it can't open the guide link, also attach this file (`SETUP.md`, download it with the download button at the top of this page) or paste the guide in.
3. Follow along. Tell Claude what you see after each step, and send a screenshot whenever something looks different.

```text
I want to set up Earn Your Scroll, a free tool that keeps the iPhone apps I choose locked until I finish my daily Becker CPA study tasks.

The full setup guide is here:
https://github.com/earn-your-scroll/earn-your-scroll/blob/main/SETUP.md
Plain-text version, if that's easier for you to read:
https://raw.githubusercontent.com/earn-your-scroll/earn-your-scroll/main/SETUP.md
If you can't open either link, tell me and I'll paste the guide in.

Please walk me through it one step at a time. I'm not a coder, so tell me exactly what to click and what I should see, then wait for me to confirm before moving on. Follow the guide's order. Build my switch, add the iPhone Shortcut with the one-tap link, set up the automation for the apps I want blocked, add the Chrome extension from the store link, then test the whole thing.

If you have Claude in Chrome, do the computer steps for me in my browser where you can, like creating the Apps Script project, pasting the code and deploying it. Stop and let me handle any Google sign-in, permission or "unsafe" warning screens, plus the Add to Chrome button. Check with me before you deploy or save anything.

My code word and switch links are private. Help me save them in my Notes app, and never put them anywhere public.

If something goes wrong, check the guide's Troubleshooting table before guessing.
```

Prefer to do it on your own? Everything you need is below.

---

## What you need

- An **iPhone** (the blocking uses the Shortcuts app)
- A computer with **Google Chrome**
- A **Becker CPA Exam Review** account with a study plan
- A **personal Gmail account**. Don't use your school Google account. Most schools block the setting this needs.

## How it works

There are three small pieces, and you'll set them up in this order.

1. **The switch.** A tiny web app in your own Google account that remembers one thing, whether today is unlocked. It relocks itself at midnight.
2. **The iPhone Shortcut.** Every time you open a blocked app, it asks your switch. If today isn't unlocked, it sends you away.
3. **The Chrome extension.** It watches your Becker home page. When Becker says "You have finished all your tasks of the day!", it flips your switch to unlocked. No clicks needed.

Nothing goes through our servers. We don't have any. Everything runs in your own Google account, your own phone and your own browser.

---

## Step 1. Build your switch (about 10 minutes, on your computer)

1. Sign in to your **personal Gmail** in Chrome, then go to **script.google.com**.
2. Click **New project**. Click "Untitled project" at the top and rename it **Earn Your Scroll**.
3. Open [`switch/switch.gs`](switch/switch.gs) in this repo and copy all of it.
4. Back in Apps Script, click into the code box, press **Ctrl+A** (Cmd+A on a Mac), delete what's there, and paste.
5. Near the top, find `const SECRET = "CHANGE-ME";` and replace `CHANGE-ME` with your own code word. Use letters and numbers only, no spaces. Don't share it, and don't change it later.
6. Optional. The switch uses Central time (Austin) to decide when "today" ends. If you live somewhere else, change `America/Chicago` on the next line to your time zone, like `America/New_York` or `America/Los_Angeles`.
7. Press **Ctrl+S** to save.
8. Click **Deploy** (top right), then **New deployment**.
9. Click the **gear icon** next to "Select type" and choose **Web app**.
10. Set **Execute as** to **Me** and **Who has access** to **Anyone**. It has to be plain "Anyone," not "Anyone with Google account."
11. Click **Deploy**. Google will ask you to authorize. Click **Authorize access**, pick your account, then **Advanced**, then **Go to Earn Your Scroll (unsafe)**, then **Allow**. This warning shows up because you wrote the app yourself and Google hasn't reviewed it. It only touches its own tiny bit of storage.
12. Copy the **Web app URL**. It ends in `/exec`.

**What you should see.** A link like `https://script.google.com/macros/s/LONG-ID/exec`.

### Make your four links

Add your code word and an action to the end of that URL. Save all four in your Notes app.

| Link | What it does | Add this to the end |
|---|---|---|
| **Status** | Answers LOCKED or UNLOCKED | `?key=YOUR-CODE-WORD&action=status` |
| **Done** | Unlocks today | `?key=YOUR-CODE-WORD&action=done` |
| **Reset** | Locks today again (handy for testing) | `?key=YOUR-CODE-WORD&action=reset` |
| **Streak** | Answers with your study streak, like 5 | `?key=YOUR-CODE-WORD&action=streak` |

So your done link looks like `https://script.google.com/macros/s/LONG-ID/exec?key=YOUR-CODE-WORD&action=done`.

**Test it.** Open your status link in a **Chrome Incognito window** (Ctrl+Shift+N). It should say **LOCKED**. Open your done link and it should say **UNLOCKED**. Then open your reset link to lock it again.

If Incognito shows a Google sign-in page or "Sorry, unable to open the file," your access setting is wrong. See Troubleshooting.

---

## Step 2. Add the Earn Your Scroll shortcut (1 to 10 minutes, on your iPhone)

Get your **status** link onto your phone first. AirDrop, a synced note or texting it to yourself all work.

### Option A. One-tap install (about 1 minute, recommended)

1. On your iPhone, open this link in Safari. https://www.icloud.com/shortcuts/7e29e11a23384c7daa3bfd721877ad41
2. Tap **Get Shortcut** (or **Set Up Shortcut**).
3. When it asks, paste your **status** link (the one ending in `action=status`). Make sure there are no spaces before or after it.
4. Tap **Add Shortcut**. You'll see a new **Earn Your Scroll** shortcut.

**Don't have the Becker app on your phone?** The shortcut's **OK fine** option opens Becker. Without the app, that step won't work. Fix it in 30 seconds. Tap the **•••** on the Earn Your Scroll tile, find **Open App** under **OK fine**, and delete it (swipe left on it, or tap the **ⓧ**). Then tap **Done**. OK fine will just leave you on the Home Screen.

Then skip to **Test it** below.

### Option B. Build it by hand (about 10 minutes)

Use this if the link doesn't work for you, or if you'd like to see how it's put together. It's nine actions.

Open the **Shortcuts** app, go to the **Shortcuts** tab, tap **+**, and name the shortcut **Earn Your Scroll**. Add these actions in this exact order. Use the search bar at the bottom to find each one.

1. **URL**. Paste your **status** link. Make sure there are no spaces before or after it.
2. **Get Contents of URL**. It connects to the URL above it on its own.
3. **Get Text from Input**. It should read "Get text from Contents of URL." Don't skip this one. Without it, the next step errors out.
4. **If**. Set it to **If Text does not contain UNLOCKED**. Tap the first blue word to pick **Text**, set the condition to **does not contain**, and type `UNLOCKED`.
5. Inside the If, add **Go to Home Screen**. This kicks you out of the app right away, so tapping outside the menu can't sneak you back in.
6. Still inside the If, under Go to Home Screen, add **Choose from Menu**. Set the prompt to `Not so fast. Finish Becker tasks first.` and name the two options **OK fine** and **Override: Instagram emergency**.
7. Under **OK fine**, add **Open App** and pick **Becker**. If you don't have the Becker app, leave this option empty. You're already on the Home Screen.
8. Under **Override: Instagram emergency**, add **URL** with `https://earn-your-scroll.github.io/earn-your-scroll/emergency.html`, then **Open URLs**. (It's a joke. There's no such thing as an Instagram emergency.)
9. Leave **Otherwise** empty, and leave nothing after **End If**.

**Getting actions inside the If or a menu option.** Press and hold the action's name and drag it into place. Let go when a gap opens up. There's no "add inside" button.

### Test it (either option)

- Open your **reset** link, then tap the shortcut to run it. You should land on the Home Screen and get the "Not so fast" menu. Tap **OK fine** and Becker should open. Run it again and tap **Override** and the joke page should open.
- Open your **done** link, then run it again. Nothing should happen. That means it let you through.
- The first run may ask to connect to script.google.com. Tap **Always Allow**.

---

## Step 3. Turn on the automation (about 3 minutes, on your iPhone)

1. In Shortcuts, tap the **Automation** tab, then **+**.
2. Scroll down and tap **App**.
3. Tap **Choose** and check **every app you want blocked**. Pick as many as you like, such as Instagram, TikTok, X, YouTube, Reddit or games. Then tap **Done**. One automation covers all of them.
4. Check **Is Opened**. Leave **Is Closed** unchecked.
5. Choose **Run Immediately**. If you see a toggle called **Ask Before Running**, turn it off. Turn off **Notify When Run** too if it's there.
6. Tap **Next** and pick **Earn Your Scroll**. If it asks for an action instead, add **Run Shortcut** and set it to Earn Your Scroll.

**Test it.** Open your **reset** link, then open **each app you picked**. Each one may flash for a split second, then you land on the Home Screen with the menu. Then open your **done** link and open them again. They should all open normally.

**Want to change your list later?** Open the automation, tap the list of apps, and check or uncheck any of them. No need to touch the shortcut.

---

## Step 4. Add the Chrome extension (about 2 minutes, on your computer)

1. In Chrome, open the Earn Your Scroll page on the Chrome Web Store. https://chromewebstore.google.com/detail/earn-your-scroll/bijcfldgcdflbknckgmegkcljnflaiai
   It's unlisted, so it won't show up if you search the store. Use this link.
2. Click **Add to Chrome**, then **Add extension**.
3. Click the **puzzle piece** icon in Chrome's toolbar and **pin** Earn Your Scroll so its icon stays visible.
4. Click the Earn Your Scroll icon, paste your **done** link, and click **Save**.

**What you should see.** The popup shows today's status, LOCKED or UNLOCKED, and your study streak once you've unlocked at least once. Chrome keeps the extension updated on its own.


---

## Step 5. Test the whole thing

1. Open your **reset** link so today is locked.
2. On your phone, open one of your blocked apps. You should land on the Home Screen with the "Not so fast" menu.
3. On your computer, finish today's tasks in Becker (or open a Becker home page that already shows the green **"You have finished all your tasks of the day!"** banner) and **refresh** the page.
4. Wait about 5 seconds and open the extension popup. It should say **UNLOCKED** with "🔥 1-day study streak."
5. Open that app again. It should open normally.

You're done. Tomorrow it starts locked again on its own.

---

## Everyday use

- **Every day starts locked.** The switch relocks at midnight (Central time unless you changed it).
- **Finish your Becker tasks on your computer in Chrome.** The extension only sees Becker in Chrome. If you study in the Becker phone app, open your Becker home page in Chrome once when you're done.
- **Refresh if a Becker tab sat open overnight.** The extension won't unlock you from yesterday's banner. Refreshing loads today's real agenda.
- **Your streak** counts the days in a row you've unlocked. It doesn't drop to 0 in the morning before you study. It only resets if you miss a whole day.

## Honest limits

This is built to add friction, not to be a fortress.

- Anyone can open their own done link or turn off the automation. That's on you.
- If your phone has no internet, the shortcut can't reach your switch and will usually let you in.
- The extension reads Becker's page. If Becker changes the wording of the green banner, the extension needs an update.

---

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| Incognito shows a Google sign-in page or "Sorry, unable to open the file" | The switch isn't open to "Anyone" | Apps Script, **Deploy**, **Manage deployments**, pencil icon. Set **Who has access** to **Anyone**, set **Version** to **New version**, and **Deploy**. If "Anyone" isn't an option, you're on a school account. Rebuild the switch in a personal Gmail |
| A link says **WRONG KEY** | The code word in the link doesn't match the one in your code | Check it letter for letter. Capitals count |
| "Shortcuts couldn't convert from Text to URL" on the **URL** action | A hidden space or line break in the pasted link | Delete the link and paste it again with nothing before or after it |
| The same error on the **If** action | The **Get Text from Input** step is missing | Add it between Get Contents of URL and If, and point the If at **Text** |
| The shortcut always blocks, even after the done link | The shortcut is getting a Google error page instead of the word UNLOCKED | Make sure the link in the shortcut exactly matches one that works in Incognito. Look for extra bits like `/u/0/` or `/a/macros/yourschool.edu/` and remove them |
| A blocked app opens anyway | The automation didn't stick, or that app isn't on its list | Open the automation and check **Run Immediately**, **Is Opened**, and that the app is checked |
| The popup says "No done link saved yet" | The link got cleared, often after removing and re-adding the extension | Paste your done link and click **Save** |
| Becker shows the banner but nothing unlocks | The page didn't get rechecked | Refresh the Becker home page and wait about 5 seconds |
| No streak line in the popup | Your switch is an older version | Update your switch (see Updating your switch below) |

## Updating your switch

When `switch/switch.gs` in this repo changes (for example, the streak was added in version 1.3), update yours like this.

1. Copy the new `switch.gs`, paste it over your code in Apps Script, and put your code word back in place of `CHANGE-ME`. Fix the time zone again if you changed it.
2. Save, then click **Deploy**, **Manage deployments**, the **pencil icon**, set **Version** to **New version**, and click **Deploy**.

Your links stay the same, so you don't have to touch the Shortcut or the extension.

## Install the newest version from this repo

You don't need this. The Chrome Web Store version is the easy way and updates on its own. This is only for when the repo has a newer version than the store, which can happen for a few days while Google reviews an update. Only do one or the other, not both.

1. If you added the store version, remove it first. Go to `chrome://extensions` and click **Remove** on Earn Your Scroll.
2. On this repo's main page, click the green **Code** button, then **Download ZIP**.
3. Unzip it. On Windows, right-click the zip, choose **Extract All**, then **Extract**. On a Mac, double-click it.
4. In `chrome://extensions`, turn on **Developer mode** (top right).
5. Click **Load unpacked** and select the **extension** folder inside what you unzipped, the one with `manifest.json` directly inside it. If Windows made a folder inside a folder with the same name, go in one more level.
6. Pin it, paste your done link, and click **Save**.

Versions installed this way don't update on their own. When the store catches up, you can remove this copy and add the store version.

## Privacy

The extension reads your Becker page only inside your browser, stores only your done link on your computer, and talks only to the switch in your own Google account. We collect nothing. Full policy is [here](https://earn-your-scroll.github.io/earn-your-scroll/privacy.html).

Built by two UT Austin accounting students. Not affiliated with or endorsed by Becker.
