"use client";

import { useEffect } from "react";

function animateCounter(element: HTMLElement) {
  const endValue = Number(element.dataset.purecounterEnd ?? 0);
  const duration = Number(element.dataset.purecounterDuration ?? 1) * 1000;
  const startValue = Number(element.dataset.purecounterStart ?? 0);
  const startTime = performance.now();

  const step = (timestamp: number) => {
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = Math.floor(startValue + (endValue - startValue) * progress);
    element.textContent = String(value);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
}

export function StatsCounterInitializer() {
  useEffect(() => {
    const counters = Array.from(document.querySelectorAll<HTMLElement>(".purecounter"));
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((counter) => observer.observe(counter));

    return () => observer.disconnect();
  }, []);

  return null;
}
