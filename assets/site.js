const FORMS_EMAIL = ""; // your @plulaiconsulting.com address
const GA_ID = "";       // Google Analytics ID, e.g. G-XXXXXXX
const CAL = "https://cal.com/zouari-med-kg0evv/30min";
const $ = id => document.getElementById(id);
const track = name => window.gtag && gtag("event", name);

$("menu").onclick = () => $("menu").setAttribute("aria-expanded", $("links").classList.toggle("open"));

document.querySelectorAll(".book").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  if (!$("cal").getAttribute("src")) $("cal").src = CAL;
  $("book").showModal();
  track("booking_open");
}));
$("close").onclick = () => $("book").close();
document.querySelectorAll(".wa, .wal, main a[href^='https://wa.me']").forEach(a => a.addEventListener("click", () => track("whatsapp_click")));

const form = $("cform");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const msg = $("msg");
  if (!FORMS_EMAIL) { msg.textContent = "The form isn’t connected yet. Please message us on WhatsApp."; return; }
  msg.textContent = "Sending…";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + FORMS_EMAIL, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    if (String((await r.json()).success) !== "true") throw new Error();
    form.reset(); msg.textContent = "Message sent.";
    track("form_submit");
  } catch { msg.textContent = "That didn’t send. Please try again."; }
});

// Analytics loads only after consent
function loadAnalytics() {
  const s = document.createElement("script");
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.append(s);
  window.dataLayer = [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date()); gtag("config", GA_ID);
}
if (GA_ID) {
  let choice;
  try { choice = localStorage.getItem("consent"); } catch {}
  if (choice === "yes") loadAnalytics();
  else if (choice !== "no") {
    const box = document.createElement("div");
    box.className = "g consent";
    box.innerHTML = 'May we use analytics cookies? <a href="/privacy/">Privacy Policy</a><br><button class="btn pri" data-c="yes">Accept</button><button class="btn" data-c="no">Decline</button>';
    box.onclick = e => {
      const c = e.target.dataset.c;
      if (!c) return;
      try { localStorage.setItem("consent", c); } catch {}
      box.remove();
      if (c === "yes") loadAnalytics();
    };
    document.body.append(box);
  }
}
