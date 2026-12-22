import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

/* Runs to its new value instead of jumping. Screen readers get the final value only. */
export const SmoothNumber = ({ value, format }: { value: number; format: (v: number) => string }) => {
  const reduce = useReducedMotion();
  const shown = useRef(value);
  const [text, setText] = useState(value);

  useEffect(() => {
    if (reduce) {
      shown.current = value;
      setText(value);
      return;
    }
    const c = animate(shown.current, value, {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        shown.current = v;
        setText(v);
      },
    });
    return () => c.stop();
  }, [value, reduce]);

  return (
    <>
      <span aria-hidden="true">{format(Math.round(text))}</span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
};
