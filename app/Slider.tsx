"use client";

import { useRef, useState } from "react";
import s from "./slider.module.css";

export type Slide = { src: string; legenda: string };

export default function Slider({ slides, nome }: { slides: Slide[]; nome: string }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);

  const ir = (n: number) => {
    const el = trilho.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section
      className={s.slider}
      aria-roledescription="carrossel"
      aria-label={`Fotos de ${nome}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") ir(Math.min(atual + 1, slides.length - 1));
        if (e.key === "ArrowLeft") ir(Math.max(atual - 1, 0));
      }}
    >
      <img className={s.clipe} src="/recortes/clipe.png" alt="" />
      <div
        ref={trilho}
        className={s.trilho}
        tabIndex={0}
        onScroll={(e) => setAtual(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {slides.map((slide, i) => (
          <figure key={i} className={s.slide}>
            <img src={slide.src} alt={slide.legenda || `Foto ${i + 1} de ${nome}`} />
            {slide.legenda && <figcaption>{slide.legenda}</figcaption>}
          </figure>
        ))}
      </div>
      <div className={s.controles}>
        <button onClick={() => ir(atual - 1)} disabled={atual === 0}>Anterior</button>
        <span aria-live="polite">{atual + 1} de {slides.length}</span>
        <button onClick={() => ir(atual + 1)} disabled={atual === slides.length - 1}>Próxima</button>
      </div>
    </section>
  );
}
