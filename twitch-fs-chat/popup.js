const DEFAULTS = { side: "left", videoPosition: "center", background: true, osrsTheme: false, bottom: 10, maxMessages: 8, underControls: true, keepMessages: false };

const bg = document.getElementById("background");
const osrsTheme = document.getElementById("osrsTheme");
const bottom = document.getElementById("bottom");
const bottomVal = document.getElementById("bottomVal");
const maxMsg = document.getElementById("maxMessages");
const maxVal = document.getElementById("maxVal");
const under = document.getElementById("underControls");
const keepMessages = document.getElementById("keepMessages");
const sideRadios = document.querySelectorAll('input[name="side"]');
const videoPositionRadios = document.querySelectorAll('input[name="videoPosition"]');

function save() {
  const side = [...sideRadios].find((r) => r.checked)?.value || "left";
  chrome.storage.sync.set({
    side,
    videoPosition: [...videoPositionRadios].find((r) => r.checked)?.value || "center",
    background: bg.checked,
    osrsTheme: osrsTheme.checked,
    bottom: Number(bottom.value),
    maxMessages: Number(maxMsg.value),
    underControls: under.checked,
    keepMessages: keepMessages.checked,
  });
}

chrome.storage.sync.get(DEFAULTS, (s) => {
  sideRadios.forEach((r) => (r.checked = r.value === s.side));
  videoPositionRadios.forEach((r) => (r.checked = r.value === s.videoPosition));
  bg.checked = s.background;
  osrsTheme.checked = s.osrsTheme;
  bottom.value = s.bottom;
  bottomVal.textContent = s.bottom + " px";
  maxMsg.value = s.maxMessages;
  maxVal.textContent = s.maxMessages;
  under.checked = s.underControls;
  keepMessages.checked = s.keepMessages;
});

sideRadios.forEach((r) => r.addEventListener("change", save));
videoPositionRadios.forEach((r) => r.addEventListener("change", save));
bg.addEventListener("change", save);
osrsTheme.addEventListener("change", save);
bottom.addEventListener("input", () => {
  bottomVal.textContent = bottom.value + " px";
  save();
});
maxMsg.addEventListener("input", () => {
  maxVal.textContent = maxMsg.value;
  save();
});
under.addEventListener("change", save);
keepMessages.addEventListener("change", save);

if (window.parent !== window) {
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" ||
        (event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.code === "KeyV")) {
      event.preventDefault();
      window.parent.postMessage({ type: "tfc-close-settings" }, "*");
    }
  }, true);
}
