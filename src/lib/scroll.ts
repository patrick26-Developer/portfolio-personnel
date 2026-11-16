/** Défile en douceur vers une section, en tenant compte de la navbar flottante. */
export function scrollToSection(id: string, offset = 88) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
