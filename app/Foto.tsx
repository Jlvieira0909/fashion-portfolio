import s from "./page.module.css";

export default function Foto({ src, alt }: { src: string; alt: string }) {
  return (
    <span className={s.foto}>
      {src ? <img src={src} alt={alt} loading="lazy" /> : <span>{alt}</span>}
    </span>
  );
}
