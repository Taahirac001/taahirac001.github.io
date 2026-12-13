"use client";

import { ReactNode, useEffect, useRef } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function AnimatedSection({ children, className = "", delay = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || reducedMotion.matches || !("IntersectionObserver" in window) || !element.animate) return;

    let animation: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Content stays visible in the HTML; animation never owns its final state.
      animation = element.animate(
        [{ opacity: 0.65, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
        { duration: 600, delay: delay * 1000, easing: "ease-out" }
      );
    }, { rootMargin: "0px 0px -50px 0px" });
    observer.observe(element);

    const stopAnimation = () => {
      if (reducedMotion.matches) {
        observer.disconnect();
        animation?.cancel();
      }
    };
    reducedMotion.addEventListener("change", stopAnimation);
    return () => {
      observer.disconnect();
      animation?.cancel();
      reducedMotion.removeEventListener("change", stopAnimation);
    };
  }, [delay]);

  return <div ref={ref} className={className}>{children}</div>;
}
