/**
 * Smooth-scrolls to the target section, offsetting by navHeight
 * so the section heading is not obscured by the fixed navigation.
 * If sectionId doesn't exist, performs no action (no-op).
 */
export function scrollToSection(sectionId: string, navHeight: number): void {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const sectionTop = element.getBoundingClientRect().top + window.scrollY;
  const scrollTarget = sectionTop - navHeight;

  window.scrollTo({
    top: scrollTarget,
    behavior: "smooth",
  });
}
