const menu = document.querySelector(".menu-button");
const nav = document.querySelector("#primary-nav");
const navLinks = [...nav.querySelectorAll("a")];

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menu.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
}

menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".site-header")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia("(min-width: 761px)").addEventListener("change", () => setMenu(false));

const pageSections = navLinks.map((link) => ({
  link,
  section: document.querySelector(link.hash),
})).sort((a, b) => a.section.offsetTop - b.section.offsetTop);
let scheduled = false;
function updateNavigation() {
  const top = document.querySelector(".site-header").offsetHeight + 16;
  let current = pageSections[0];
  for (const entry of pageSections) {
    if (entry.section.getBoundingClientRect().top <= top) current = entry;
  }
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
    current = pageSections[pageSections.length - 1];
  }
  for (const { link } of pageSections) {
    link.classList.toggle("active", link === current.link);
    if (link === current.link) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  scheduled = false;
}
function scheduleNavigationUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateNavigation);
}
window.addEventListener("scroll", scheduleNavigationUpdate, { passive: true });
window.addEventListener("resize", scheduleNavigationUpdate);
updateNavigation();

const dialog = document.querySelector("#film-dialog");
const video = dialog.querySelector("video");
for (const trigger of document.querySelectorAll("[data-film]")) {
  trigger.addEventListener("click", () => {
    dialog.showModal();
    video.currentTime = 0;
    // Native controls remain available when the browser requires another tap.
    video.play().catch(() => {});
  });
}
document.querySelector("#film-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener("close", () => video.pause());
