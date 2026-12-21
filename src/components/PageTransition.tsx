import { ReactNode, useEffect, useRef, useState } from "react";
import { Location, useLocation } from "react-router-dom";
import logoSrc from "@/assets/flow-theory-logo.png";

// Timing (ms): the overlay sweeps in, holds on the logo while the page swaps, then sweeps out.
const COVER = 520;
const HOLD = 380;
const REVEAL = 620;

type Phase = "idle" | "cover" | "reveal";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Renders the routes for the page currently on screen. On navigation to a new path it plays the
 * flow overlay (flowing lines + logo), swaps the page while the screen is covered, then reveals it.
 */
export const PageTransition = ({ children }: { children: (location: Location) => ReactNode }) => {
  const location = useLocation();
  const [shown, setShown] = useState<Location>(location);
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (location.pathname === shown.pathname) {
      if (location.key !== shown.key) setShown(location); // hash or search change only
      return;
    }
    if (prefersReducedMotion()) {
      setShown(location);
      return;
    }
    timers.current.forEach(clearTimeout);
    setPhase("cover");
    timers.current = [
      window.setTimeout(() => {
        setShown(location);
      }, COVER + HOLD / 2),
      window.setTimeout(() => setPhase("reveal"), COVER + HOLD),
      window.setTimeout(() => setPhase("idle"), COVER + HOLD + REVEAL),
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <>
      {children(shown)}
      {phase !== "idle" && (
        <div aria-hidden="true" className={`ft-transition ft-transition--${phase}`}>
          <svg className="ft-transition__flow" viewBox="0 0 1200 800" preserveAspectRatio="none">
            {Array.from({ length: 9 }).map((_, i) => {
              const y = 120 + i * 70;
              const a = 60 + (i % 3) * 30;
              return (
                <path
                  key={i}
                  className="ft-transition__line"
                  style={{ animationDelay: `${i * 45}ms`, opacity: 0.25 + (i % 4) * 0.18 }}
                  d={`M-100 ${y} C 200 ${y - a}, 400 ${y + a}, 600 ${y} S 1000 ${y - a}, 1300 ${y}`}
                />
              );
            })}
          </svg>
          <div className="ft-transition__brand">
            <img src={logoSrc} alt="" className="ft-transition__logo" />
            <span className="ft-transition__word">
              FLOW THEORY <span className="text-primary">AI</span>
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default PageTransition;
