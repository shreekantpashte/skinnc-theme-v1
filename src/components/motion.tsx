import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Becomes true once the element scrolls into view (never resets). */
export function useInView<T extends Element>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { setInView(true); io.disconnect(); }
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

/** Fade + rise + un-blur on scroll. variant "clip" wipes an image in from the bottom instead. */
export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "clip";
}) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`${variant === "clip" ? "reveal-clip" : "reveal"} ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** Splits text into words that rise out of a mask one after another. Remount (key) to replay. */
export function SplitWords({ text, delay = 0, step = 70 }: { text: string; delay?: number; step?: number }) {
  return (
    <span aria-label={text} role="text">
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden="true" className="word-mask">
            <span className="word-rise" style={{ animationDelay: `${delay + i * step}ms` }}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/** Counts from 0 to `to` when scrolled into view. */
export function CountUp({ to, decimals = 0, duration = 1600 }: { to: number; decimals?: number; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setVal(to); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setVal(to * (1 - Math.pow(1 - p, 3))); // ease-out cubic
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return <span ref={ref}>{val.toFixed(decimals)}</span>;
}
