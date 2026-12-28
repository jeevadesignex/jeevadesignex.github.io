const $ = s => document.querySelector(s);

const media = (src, label) => !src ? `<div class="media">${label}</div>`
  : src.endsWith(".mp4") ? `<div class="media"><video src="${src}" muted loop playsinline controls></video></div>`
  : `<div class="media"><img src="${src}" alt="${label}"></div>`;

function render(filter) {
  const list = PROJECTS.filter(p => !filter || p.tags.includes(filter));
  $("#projects").innerHTML = list.map(p => `<article class="card">
    ${media(p.image, p.title + " image")}<h3>${p.title}</h3><p>${p.text}</p>
    ${p.page ? `<a href="${p.page}">View case study</a>` : "<em>Case study coming soon</em>"}
  </article>`).join("") || "<p>No projects here yet.</p>";
}
render();

document.querySelectorAll(".pill").forEach(btn => btn.onclick = () => {
  const on = btn.getAttribute("aria-pressed") !== "true";
  document.querySelectorAll(".pill").forEach(b => b.setAttribute("aria-pressed", "false"));
  btn.setAttribute("aria-pressed", on);
  render(on ? btn.dataset.filter : null);
  $("#work").scrollIntoView();
});

$("#clips").innerHTML = PROJECTS.map(p => `<div><h3>${p.title}</h3>
  <div class="slot">${media(p.edit, "Edited clip")}</div>
  <button class="btn" data-raw="${p.raw}" data-edit="${p.edit}">Show raw</button></div>`).join("");

document.querySelectorAll("[data-raw]").forEach(btn => btn.onclick = () => {
  const raw = btn.textContent === "Show raw";
  btn.previousElementSibling.innerHTML = media(raw ? btn.dataset.raw : btn.dataset.edit, raw ? "Raw clip" : "Edited clip");
  btn.textContent = raw ? "Show edit" : "Show raw";
});

// Mascot leans toward the pointer
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  addEventListener("pointermove", e => {
    $("#mascot").style.transform = `rotate(${(e.clientX / innerWidth - .5) * 8}deg)`;
  });

$("#form").onsubmit = async e => {
  e.preventDefault();
  const form = e.target, status = $("#status");
  try {
    const res = await fetch(form.action, { method:"POST", body:new FormData(form), headers:{ Accept:"application/json" } });
    if (!res.ok) throw 0;
    form.reset(); status.textContent = "Message sent. I'll reply soon.";
  } catch { status.textContent = "Couldn't send. Please email jeevadesignex@outlook.com."; }
};
