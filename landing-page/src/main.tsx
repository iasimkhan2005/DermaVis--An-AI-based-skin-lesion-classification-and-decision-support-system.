import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

function LandingPage() {
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();

    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches ||
        !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("reveal-in");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15 });

    document.querySelectorAll("[data-reveal]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <App />;
}

const root = document.getElementById("root");
if (root) createRoot(root).render(<LandingPage />);
