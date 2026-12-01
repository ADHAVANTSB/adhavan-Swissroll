"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  navigation,
  profile,
  type Project,
} from "@/content/site";
import { Chrome } from "@/components/Chrome";
import { Close, ProjectGlyphIcon } from "@/components/Icons";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Work } from "@/components/sections/Work";
import { Experience } from "@/components/sections/Experience";
import { Connect } from "@/components/sections/Connect";

const LAST_INDEX = navigation.length - 1;

export function Portfolio() {
  const scrollerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const projectDialogRef = useRef<HTMLDialogElement>(null);
  const activeRef = useRef(0);

  const [active, setActive] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const goTo = useCallback(
    (index: number, behavior: ScrollBehavior = "smooth") => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      const next = Math.max(0, Math.min(LAST_INDEX, index));
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const scrollBehavior = reduceMotion ? "auto" : behavior;
      const phone = window.matchMedia("(max-width: 699px)").matches;
      // Rotated mode scrolls along clientHeight; the rail's width is only 100vh.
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
          behavior: scrollBehavior,
        });
      } else {
        scroller.scrollTo({
          top: next * step,
          behavior: scrollBehavior,
        });
      }
    },
    [],
  );

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const isPhone = () => window.matchMedia("(max-width: 699px)").matches;

    const updateProgress = () => {
      const phone = isPhone();
      const max = phone
        ? scroller.scrollWidth - scroller.clientWidth
        : scroller.scrollHeight - scroller.clientHeight;
      const offset = phone ? scroller.scrollLeft : scroller.scrollTop;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${
          max > 0 ? Math.min(offset / max, 1) : 0
        })`;
      }
    };

    const initialHash = window.location.hash.replace("#", "");
    const initialIndex = navigation.findIndex((item) => item.id === initialHash);
    if (initialIndex > 0) {
      requestAnimationFrame(() => goTo(initialIndex, "auto"));
    }

    updateProgress();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateProgress();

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
      if (document.querySelector("dialog[open]")) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          "input, textarea, select, [contenteditable='true']",
        )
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
        goTo(0);
        return;
      }

      if (event.key === "End") {
        event.preventDefault();
        goTo(LAST_INDEX);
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
      const hash = window.location.hash.replace("#", "");
      const index = navigation.findIndex((item) => item.id === hash);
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
        updateProgress();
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

  useEffect(() => {
    const dialog = projectDialogRef.current;
    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  return (
    <div className="site">
      <Chrome active={active} onNavigate={goTo} progressRef={progressRef} />

      <main
        id="main"
        className="scroller"
        ref={scrollerRef}
        tabIndex={-1}
        aria-label="Adhavan T S B — portfolio"
      >
        <div className="track">
          <Hero onNavigate={goTo} isActive={active === 0} />
          <About isActive={active === 1} />
          <Skills isActive={active === 2} />
          <Work onOpen={setSelectedProject} isActive={active === 3} />
          <Experience isActive={active === 4} />
          <Connect onNavigate={goTo} isActive={active === 5} />
        </div>
      </main>

      {selectedProject ? (
        <dialog
          ref={projectDialogRef}
          className="project-dialog"
          aria-labelledby="project-dialog-title"
          aria-describedby="project-overview"
          onClose={() => setSelectedProject(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              projectDialogRef.current?.close();
            }
          }}
        >
          <article className="project-modal">
            <header className="project-modal-head">
              <p className="modal-eyebrow">
                {selectedProject.number} · {selectedProject.category}
                {selectedProject.active ? (
                  <span className="project-badge">Active</span>
                ) : null}
              </p>
              <button
                type="button"
                className="modal-close"
                onClick={() => projectDialogRef.current?.close()}
                aria-label="Close project details"
              >
                <Close />
              </button>
              <h2 id="project-dialog-title">{selectedProject.title}</h2>
              <ProjectGlyphIcon
                glyph={selectedProject.glyph}
                className="modal-glyph"
              />
            </header>

            <div className="project-modal-body">
              <p className="modal-overview" id="project-overview">
                {selectedProject.overview}
              </p>

              <div className="modal-columns">
                <section>
                  <h3>What I worked on</h3>
                  <ul className="modal-list">
                    {selectedProject.contributions.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h3>Stack</h3>
                  <ul className="stack-chips">
                    {selectedProject.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            <footer className="project-modal-foot">
              <a
                className="submit-button"
                href={`mailto:${profile.email}?subject=${encodeURIComponent(
                  `Let's talk about ${selectedProject.title}`,
                )}`}
              >
                Talk about this project
              </a>
              <button
                type="button"
                className="modal-back"
                onClick={() => projectDialogRef.current?.close()}
              >
                Back to work
              </button>
            </footer>
          </article>
        </dialog>
      ) : null}
    </div>
  );
}
