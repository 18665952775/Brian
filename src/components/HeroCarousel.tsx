"use client";

import { useEffect, useState } from "react";
import type { PhotoRef } from "@/lib/media";

export function HeroCarousel({
  slides,
  sampleLabel,
  prevLabel,
  nextLabel,
  dotLabel,
}: {
  slides: PhotoRef[];
  sampleLabel: string;
  prevLabel: string;
  nextLabel: string;
  dotLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    for (const slide of slides) {
      const image = new Image();
      image.src = slide.fallback ?? slide.src;
    }
  }, [slides]);

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  function go(next: number) {
    setIndex((next + count) % count);
  }

  return (
    <div
      className="hero-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <figure className="photo home-hero-photo">
        {slides.map((slide, slideIndex) => (
          <img
            key={slide.src}
            src={slide.fallback ?? slide.src}
            srcSet={slide.srcSet}
            sizes="100vw"
            alt={slideIndex === index ? slide.alt : ""}
            width={slide.width}
            height={slide.height}
            decoding="async"
            style={slide.focus ? { objectPosition: slide.focus } : undefined}
            className={slideIndex === index ? "is-active" : undefined}
            aria-hidden={slideIndex === index ? undefined : true}
          />
        ))}
        <figcaption>{sampleLabel}</figcaption>
      </figure>
      <button className="hero-shift hero-prev" type="button" aria-label={prevLabel} onClick={() => go(index - 1)}>
        ‹
      </button>
      <button className="hero-shift hero-next" type="button" aria-label={nextLabel} onClick={() => go(index + 1)}>
        ›
      </button>
      <div className="hero-dots" role="tablist" aria-label={dotLabel}>
        {slides.map((item, slideIndex) => (
          <button
            key={item.src}
            type="button"
            role="tab"
            aria-selected={slideIndex === index}
            aria-label={`${dotLabel} ${slideIndex + 1}`}
            className={slideIndex === index ? "is-active" : undefined}
            onClick={() => setIndex(slideIndex)}
          />
        ))}
      </div>
    </div>
  );
}
