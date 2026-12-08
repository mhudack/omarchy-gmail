# omarchy-gmail

A minimal Chromium / Chrome Manifest V3 extension that declutters Gmail, compacts the header, and gives Gmail's dark theme a dark compose window and dark conversation view. Built for running Gmail as a web app on [Omarchy](https://omarchy.org), and works in any Chromium-based browser.

## What it does

- **Hides UI clutter** (`gmail.css` + `upgrade.js`):
  - Left navigation pane (Compose, Inbox, labels — use Gmail keyboard shortcuts like `c` to compose, `g` `i` for Inbox)
  - Right side panel (Calendar, Keep, Tasks, Contacts, add-ons)
  - Header extras: chat status chip, Studio, Ask Gemini, the "Upgrade" button, and the Workspace org logo/pill beside the profile photo
  - Footer (storage, Terms, Program Policies, last account activity)
  - Thread clutter: Gemini AI Overview summary, emoji reaction buttons, and the bottom Reply / Reply all / Forward / Share in chat button rail (the per-message reply arrow and `r` / `a` / `f` shortcuts still work)
- **Compact 24px header** (`gmail.css`):
  - Shrinks the top bar from 64px to 24px with a 22px search pill
  - Crops the multicolor "M" off the Gmail logo, keeping just the wordmark
- **Dark compose window and conversation view** (`gmail.css`):
  - Gmail's built-in dark theme leaves open threads and the compose popup white; this inverts them while rotating hues back so colors look natural and double-inverts photos, avatars, and videos so media stays normal
  - Pairs best with Gmail's built-in Dark theme (so the inbox list is dark too)
- **Live CSS reloading** (`background.js` + `apply.js`):
  - Re-reads `gmail.css` from disk on load and window focus, so edits apply the next time you focus Gmail without reloading the extension

## Install

Clone the repository anywhere on your machine:

```bash
git clone https://github.com/mhudack/omarchy-gmail.git ~/omarchy-gmail
```

### Omarchy (Chromium)

Add the cloned directory to the `--load-extension=` flag in `~/.config/chromium-flags.conf` (comma-separated if you already load other extensions):

```text
--load-extension=/path/to/omarchy-gmail
```

Then restart Chromium.

To run Gmail as an Omarchy web app:

```bash
omarchy webapp install "Gmail" "https://mail.google.com/"
```

### Google Chrome (or manual install in Chromium)

Chrome ignores `--load-extension`, so load it manually:

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select the cloned `omarchy-gmail` directory

### CSS only

If you already use a userstyle manager (such as Stylus), you can copy `gmail.css` directly for `mail.google.com`. The only piece outside CSS is `upgrade.js`, which hides the "Upgrade" button when it only has a text label.

## Customizing

Each tweak in `gmail.css` is in its own commented section—delete or edit any block you don't want, then focus your Gmail window to see the change immediately.

> **Note:** Gmail uses obfuscated class names that occasionally change. Where possible, selectors target stable `role` and `aria-label` attributes; if a hidden element reappears after a Gmail update, inspect it in DevTools and update the corresponding selector in `gmail.css`.

## License

MIT
