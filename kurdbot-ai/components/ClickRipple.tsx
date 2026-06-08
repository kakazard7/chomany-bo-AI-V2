"use client";

import { useEffect } from "react";

const RIPPLE_DURATION_MS = 650;
const MAX_CONCURRENT_RIPPLES = 14;

/**
 * Spawns a glowing gradient ripple at every click, anywhere on the page.
 * Renders nothing itself — it just manages plain DOM nodes directly so the
 * effect stays decoupled from React's render cycle (and can't leak state
 * into it). Each ripple removes itself once its animation ends, with a
 * timeout fallback in case `animationend` never fires.
 */
export default function ClickRipple() {
  useEffect(() => {
    let activeCount = 0;

    function spawnRipple(x: number, y: number) {
      if (activeCount >= MAX_CONCURRENT_RIPPLES) return;
      activeCount++;

      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      let removed = false;
      const remove = () => {
        if (removed) return;
        removed = true;
        ripple.remove();
        activeCount--;
      };

      ripple.addEventListener("animationend", remove, { once: true });
      window.setTimeout(remove, RIPPLE_DURATION_MS + 300);

      document.body.appendChild(ripple);
    }

    function handleClick(e: MouseEvent) {
      spawnRipple(e.clientX, e.clientY);
    }

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
      document.querySelectorAll(".click-ripple").forEach((el) => el.remove());
    };
  }, []);

  return null;
}
