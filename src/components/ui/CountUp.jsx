import { useEffect, useRef, useState } from "react";

function formatValue(value, decimals, pad) {
  const fixed = Number(value).toFixed(decimals);
  return pad ? fixed.padStart(pad, "0") : fixed;
}

/**
 * Animates a number from 0 to `value` the first time it scrolls into view.
 * The final value is always present in the DOM for assistive tech and tests.
 */
export default function CountUp({
  value,
  decimals = 0,
  pad = 0,
  suffix = "",
  duration = 1400,
  className = "",
}) {
  const ref = useRef(null);
  const started = useRef(false);
  const [display, setDisplay] = useState(() => formatValue(value, decimals, pad));

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduced || typeof IntersectionObserver === "undefined") {
      setDisplay(formatValue(value, decimals, pad));
      return;
    }

    let raf = 0;

    const run = () => {
      if (started.current) return;
      started.current = true;
      setDisplay(formatValue(0, decimals, pad));
      const startTime = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(formatValue(value * eased, decimals, pad));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setDisplay(formatValue(value, decimals, pad));
        }
      };

      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, decimals, pad, duration]);

  const finalText = `${formatValue(value, decimals, pad)}${suffix}`;

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}
