"use client";

import { useEffect, useState } from "react";

const slides = [
  "/assets/img/hero-carousel/hero-carousel-1.jpg",
  "/assets/img/hero-carousel/hero-carousel-2.jpg",
  "/assets/img/hero-carousel/hero-carousel-3.jpg",
  "/assets/img/hero-carousel/hero-carousel-4.jpg",
  "/assets/img/hero-carousel/hero-carousel-5.jpg",
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = slides.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [total]);

  return (
    <div className="hero-carousel" aria-roledescription="carousel" aria-label="Hero slider">
      {slides.map((slide, index) => (
        <div
          key={slide}
          className={`hero-slide ${index === activeIndex ? "active" : ""}`}
          aria-hidden={index !== activeIndex}
        >
          <img src={slide} alt={`Hero ${index + 1}`} />
        </div>
      ))}

      <button
        type="button"
        className="hero-control hero-control-prev"
        onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
        aria-label="Previous slide"
      >
        <span className="carousel-control-prev-icon bi bi-chevron-left" aria-hidden="true" />
      </button>

      <button
        type="button"
        className="hero-control hero-control-next"
        onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
        aria-label="Next slide"
      >
        <span className="carousel-control-next-icon bi bi-chevron-right" aria-hidden="true" />
      </button>
    </div>
  );
}
