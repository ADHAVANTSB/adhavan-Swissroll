"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Connect } from "@/components/sections/Connect";

const LAST_INDEX = navigation.length - 1;

export function Portfolio() {
  const scrollerRef = useRef<HTMLElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);

  const goTo = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const next = Math.max(0, Math.min(LAST_INDEX, index));
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const phone = window.matchMedia("(max-width: 600px)").matches;
      const step = phone ? scroller.clientWidth : scroller.clientHeight;

      activeRef.current = next;
      setActive(next);
      const id = navigation[next]?.id;
      if (id && window.location.hash !== `#${id}`) {
        window.history.replaceState(null, "", `#${id}`);
      }

      if (phone) {
        scroller.scrollTo({
          left: next * step,
          behavior: reduceMotion ? "auto" : behavior,
        });
      } else {
        scroller.scrollTo({
          top: next * step,
          behavior: reduceMotion ? "auto" : behavior,
        });
      }
    },
    [],
  );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const isPhone = () => window.matchMedia("(max-width: 600px)").matches;

    const initialIndex = navigation.findIndex(
      (item) => item.id === window.location.hash.replace("#", ""),
    );
    if (initialIndex >= 0) {
      requestAnimationFrame(() => goTo(initialIndex, "auto"));
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const phone = isPhone();
        const size = phone ? scroller.clientWidth : scroller.clientHeight;
        const offset = phone ? scroller.scrollLeft : scroller.scrollTop;
        if (!size) return;

        const index = Math.max(
          0,
          Math.min(LAST_INDEX, Math.round(offset / size)),
        );
        if (index !== activeRef.current) {
          activeRef.current = index;
          setActive(index);
          const id = navigation[index]?.id;
          if (id) {
            window.history.replaceState(null, "", `#${id}`);
          }
        }
      });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target?.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      const phone = isPhone();
      const size = phone ? scroller.clientWidth : scroller.clientHeight;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

      if (event.key === "Home") {
        event.preventDefault();
        goTo(0, behavior);
        return;
      }

      if (event.key === "End") {
        event.preventDefault();
        goTo(LAST_INDEX, behavior);
        return;
      }

      let distance = 0;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        distance = size * 0.18;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        distance = size * -0.18;
      } else if (event.key === "PageDown") {
        distance = size * 0.8;
      } else if (event.key === "PageUp") {
        distance = size * -0.8;
      } else if (event.key === " ") {
        if (target?.closest("button, a, [role='button']")) return;
        distance = size * (event.shiftKey ? -0.8 : 0.8);
      } else {
        return;
      }

      event.preventDefault();
      if (phone) {
        scroller.scrollBy({ left: distance, behavior });
      } else {
        scroller.scrollBy({ top: distance, behavior });
      }
    };

    const onHashChange = () => {
      const index = navigation.findIndex(
        (item) => item.id === window.location.hash.replace("#", ""),
      );
      if (index >= 0) goTo(index);
    };

    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        const phone = isPhone();
        if (phone) {
          scroller.scrollTop = 0;
          scroller.scrollLeft = activeRef.current * scroller.clientWidth;
        } else {
          scroller.scrollLeft = 0;
          scroller.scrollTop = activeRef.current * scroller.clientHeight;
        }
      });
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", onResize);

    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(resizeFrame);
    };
  }, [goTo]);

  return (
    <div className="site">
      <nav className="section-nav" aria-label="Portfolio sections">
        {navigation.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === index ? "true" : undefined}
            onClick={(event) => {
              event.preventDefault();
              goTo(index);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <main
        id="main"
        className="scroller"
        ref={scrollerRef}
        tabIndex={-1}
        aria-label="Adhavan T S B — portfolio"
      >
        <div className="track">
          <Hero />
          <About />
          <Skills />
          <Work />
          <Experience />
          <Connect />
        </div>
      </main>
    </div>
  );
}
