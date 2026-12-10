import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function animateSectionReveal(element, delay = 0) {
  if (!element || prefersReducedMotion()) return null;
  ensureGsapRegistered();
  return gsap.fromTo(
    element,
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      delay,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true,
      },
    }
  );
}

export { gsap, ScrollTrigger };
