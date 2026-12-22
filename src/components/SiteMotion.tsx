import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Enhance existing pages without hiding content when JavaScript is unavailable.
const SiteMotion = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !window.IntersectionObserver) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(
      "main > .container > .text-center, section[id] > div > .text-center, " +
      ".member-card, main .grid > div, section[id] .grid > div, footer"
    )).filter((element, _, all) => !all.some((parent) => parent !== element && parent.contains(element)));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.setAttribute("data-reveal", "visible");
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.08 });

    elements.forEach((element) => {
      const siblings = Array.from(element.parentElement?.children || []);
      element.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(element), 3) * 70}ms`);
      element.setAttribute("data-reveal", "pending");
      observer.observe(element);
    });

    const disable = () => {
      if (preference.matches) {
        observer.disconnect();
        elements.forEach((element) => element.setAttribute("data-reveal", "visible"));
      }
    };
    preference.addEventListener("change", disable);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", disable);
      elements.forEach((element) => {
        element.removeAttribute("data-reveal");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
};

export default SiteMotion;