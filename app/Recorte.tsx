"use client";

import s from "./page.module.css";

export default function Recorte({ nome, lugar }: { nome: string; lugar: string }) {
  const esconder = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth === 0) img.hidden = true;
  };
  return (
    <img
      ref={esconder}
      className={`${s.recorte} ${s[lugar]}`}
      src={`/recortes/${nome}.png`}
      alt=""
      onError={(e) => (e.currentTarget.hidden = true)}
    />
  );
}
