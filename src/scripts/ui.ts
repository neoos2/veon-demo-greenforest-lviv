// Channel dialog, bottom bar and menu sheet. Everything degrades to plain anchors without JS.
const dialog = document.querySelector<HTMLDialogElement>("#kanaly");
const courseSlot = dialog?.querySelector<HTMLElement>("[data-sheet-course]");
const headingSlot = dialog?.querySelector<HTMLElement>("[data-sheet-heading]");
let opener: HTMLElement | null = null;

function closeSheet(): void {
  if (!dialog?.open) return;
  dialog.classList.add("is-closing");
  const done = (): void => {
    dialog.classList.remove("is-closing");
    dialog.close();
  };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) done();
  else window.setTimeout(done, 200);
}

if (dialog && typeof dialog.showModal === "function") {
  document.querySelectorAll<HTMLElement>("[data-trial]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      opener = el;
      const course = el.dataset.trial ?? "";
      if (courseSlot) courseSlot.textContent = course ? ` — ${course}` : "";
      if (headingSlot) headingSlot.textContent = el.dataset.heading || "Пробне заняття";
      document.querySelector<HTMLDetailsElement>("details.menu[open]")?.removeAttribute("open");
      dialog.showModal();
    });
  });
  dialog.querySelector("[data-sheet-close]")?.addEventListener("click", closeSheet);
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog) closeSheet();
  });
  dialog.addEventListener("cancel", (ev) => {
    ev.preventDefault();
    closeSheet();
  });
  dialog.addEventListener("close", () => opener?.focus());
}

// Menu sheet: close after choosing an anchor or on Escape.
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
menu?.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", () => menu.removeAttribute("open")));
document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape" && menu?.open) {
    menu.removeAttribute("open");
    menu.querySelector("summary")?.focus();
  }
});

// Bottom bar on phones: visible once the hero has left the viewport.
const hero = document.querySelector("#hero");
const bar = document.querySelector<HTMLElement>(".bottom-bar");
if (hero && bar && "IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {
    const show = !entry.isIntersecting;
    bar.classList.toggle("is-shown", show);
    bar.toggleAttribute("inert", !show);
  }).observe(hero);
}
