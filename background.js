// Injects gmail.css into Gmail tabs as a user stylesheet. The file is read
// from disk each time a tab asks, so an edit to gmail.css shows up the next
// time Gmail is focused, without reloading the extension. Remembers what it
// injected per tab (in session storage, which survives the worker being
// suspended) so it can swap the old stylesheet out when the file changes.

const read = async (url) => {
  try {
    const r = await fetch(url, { cache: "no-store" });
    return r.ok ? await r.text() : null;
  } catch {
    return null;
  }
};

const swap = async (tabId, css) => {
  const key = `${tabId}:gmail`;
  const old = (await chrome.storage.session.get(key))[key] || "";
  if (old === css) return;
  const target = { tabId };
  if (old) await chrome.scripting.removeCSS({ target, css: old, origin: "USER" }).catch(() => {});
  if (css) await chrome.scripting.insertCSS({ target, css, origin: "USER" }).catch(() => {});
  await chrome.storage.session.set({ [key]: css });
};

const forget = (tabId) => chrome.storage.session.remove(`${tabId}:gmail`);

chrome.tabs.onRemoved.addListener(forget);

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  const tabId = sender.tab?.id;
  if (tabId == null || sender.frameId !== 0) return;
  (async () => {
    if (msg.type === "load") await forget(tabId); // fresh page, nothing injected yet
    if (msg.type === "load" || msg.type === "refresh") {
      const css = await read(chrome.runtime.getURL("gmail.css"));
      // A failed read (file mid-save) keeps the current styles.
      if (css !== null) await swap(tabId, css);
    }
    reply({});
  })();
  return true;
});
