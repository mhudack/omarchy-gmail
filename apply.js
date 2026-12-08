// Ask the background worker to (re)apply gmail.css. It reads the file fresh
// each time, so an edit shows up the next time Gmail is focused, without
// reloading the extension.
(() => {
  const refresh = (type = "refresh") =>
    chrome.runtime.sendMessage({ type }).catch(() => {});

  refresh("load");
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
  window.addEventListener("focus", () => refresh());
})();
