"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import s from "../styles/photo-table.module.css";

const stackedSpots = [
  [2, 4, -7],
  [50, 0, 5],
  [10, 48, 4],
  [52, 46, -5],
];

const rowSpots = [
  [1, 10],
  [26, 4],
  [51, 12],
  [76, 6],
];

export default function PhotoTable({
  photos,
  name,
}: {
  photos: string[];
  name: string;
}) {
  const { t } = useLanguage();
  const [pieces, setPieces] = useState(
    stackedSpots.map(([x, y], i) => ({ x, y, z: i })),
  );
  const [zoomed, setZoomed] = useState("");
  const touch = useRef({ x: 0, y: 0, moved: false });
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 800px)");
    const arrange = () =>
      setPieces(
        (wide.matches ? rowSpots : stackedSpots).map(([x, y], i) => ({
          x,
          y,
          z: i,
        })),
      );
    arrange();
    wide.addEventListener("change", arrange);
    return () => wide.removeEventListener("change", arrange);
  }, []);

  return (
    <div className={s.table}>
      {photos.slice(0, 4).map((photo, i) => (
        <button
          key={i}
          className={s.piece}
          style={{
            left: `${pieces[i].x}%`,
            top: `${pieces[i].y}%`,
            zIndex: pieces[i].z,
            rotate: `${stackedSpots[i][2]}deg`,
          }}
          aria-label={t.table.enlarge(i + 1, name)}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            touch.current = { x: e.clientX, y: e.clientY, moved: false };
            const topLayer = Math.max(...pieces.map((p) => p.z)) + 1;
            setPieces((list) =>
              list.map((p, n) => (n === i ? { ...p, z: topLayer } : p)),
            );
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const dx = e.clientX - touch.current.x;
            const dy = e.clientY - touch.current.y;
            if (!touch.current.moved && Math.hypot(dx, dy) < 6) return;
            const area = e.currentTarget.parentElement!.getBoundingClientRect();
            const piece = e.currentTarget;
            const limitX = 102 - (piece.offsetWidth / area.width) * 100;
            const limitY = 102 - (piece.offsetHeight / area.height) * 100;
            touch.current = { x: e.clientX, y: e.clientY, moved: true };
            setPieces((list) =>
              list.map((p, n) =>
                n === i
                  ? {
                      ...p,
                      x: Math.min(
                        limitX,
                        Math.max(-2, p.x + (dx / area.width) * 100),
                      ),
                      y: Math.min(
                        limitY,
                        Math.max(-2, p.y + (dy / area.height) * 100),
                      ),
                    }
                  : p,
              ),
            );
          }}
          onClick={(e) => {
            if (e.detail !== 0 && touch.current.moved) return;
            setZoomed(photo);
            dialog.current?.showModal();
          }}
        >
          <img src={photo} alt="" draggable={false} />
        </button>
      ))}
      <dialog
        ref={dialog}
        className={s.zoom}
        onClick={() => dialog.current?.close()}
      >
        {zoomed && <img src={zoomed} alt={t.table.enlarged(name)} />}
        <button>{t.project.close}</button>
      </dialog>
    </div>
  );
}
