import { useEffect, useRef, useState } from "react";

/** Adds `.is-in` to every `[data-reveal]` element as it scrolls into view. */
export function useRevealAll() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

/** Returns the id of the chapter currently filling the middle of the viewport. */
export function useActiveChapter(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** 0 → 1 reading progress through the page. */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setP(max > 0 ? window.scrollY / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return p;
}

const SFX_WORDS = ["POW!", "ZAP!", "BAM!", "THWIP!", "WHAM!", "KAPOW!", "BOOM!", "ZOK!"];

/**
 * Click anywhere that isn't interactive → a sound-effect burst pops at the cursor.
 * Returns the live bursts plus `fire(x, y, word)` for components that want one on purpose.
 */
export function useSfxBursts() {
  const [bursts, setBursts] = useState([]);
  const nextId = useRef(0);

  const fire = (x, y, word) => {
    const id = nextId.current++;
    const text = word || SFX_WORDS[Math.floor(Math.random() * SFX_WORDS.length)];
    const rot = Math.round(Math.random() * 30 - 15);
    setBursts((b) => [...b, { id, x, y, text, rot }]);
    setTimeout(() => setBursts((b) => b.filter((s) => s.id !== id)), 900);
  };

  useEffect(() => {
    const onClick = (e) => {
      if (e.target.closest("a, button, input, textarea, [data-no-sfx]")) return;
      fire(e.clientX, e.clientY);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  return { bursts, fire };
}
