"use client";

import { useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import s from "../styles/photo-slider.module.css";

export type Slide = { src: string; caption: string };

export default function PhotoSlider({
  slides,
  name,
}: {
  slides: Slide[];
  name: string;
}) {
  const { t } = useLanguage();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    const element = track.current;
    if (element)
      element.scrollTo({
        left: index * element.clientWidth,
        behavior: "smooth",
      });
  };

  return (
    <section
      className={s.slider}
      aria-roledescription={t.slider.carousel}
      aria-label={t.slider.photos(name)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight")
          goTo(Math.min(current + 1, slides.length - 1));
        if (e.key === "ArrowLeft") goTo(Math.max(current - 1, 0));
      }}
    >
      <img className={s.clip} src="/cutouts/paper-clip.png" alt="" />
      <div
        ref={track}
        className={s.track}
        tabIndex={0}
        onScroll={(e) =>
          setCurrent(
            Math.round(
              e.currentTarget.scrollLeft / e.currentTarget.clientWidth,
            ),
          )
        }
      >
        {slides.map((slide, index) => (
          <figure key={slide.src} className={s.slide}>
            <img
              src={slide.src}
              alt={slide.caption || t.slider.photo(index + 1, name)}
            />
            {slide.caption && <figcaption>{slide.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <div className={s.controls}>
        <button onClick={() => goTo(current - 1)} disabled={current === 0}>
          {t.slider.previous}
        </button>
        <span aria-live="polite">
          {t.slider.position(current + 1, slides.length)}
        </span>
        <button
          onClick={() => goTo(current + 1)}
          disabled={current === slides.length - 1}
        >
          {t.slider.next}
        </button>
      </div>
    </section>
  );
}
