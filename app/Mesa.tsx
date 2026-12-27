"use client";

import { useEffect, useRef, useState } from "react";
import s from "./page.module.css";

const lugares = [
  [2, 4, -7],
  [50, 0, 5],
  [10, 48, 4],
  [52, 46, -5],
];

const emLinha = [
  [1, 10],
  [26, 4],
  [51, 12],
  [76, 6],
];

export default function Mesa({
  fotos,
  nome,
}: {
  fotos: string[];
  nome: string;
}) {
  const [pecas, setPecas] = useState(
    lugares.map(([x, y], i) => ({ x, y, z: i })),
  );
  const [zoom, setZoom] = useState("");
  const toque = useRef({ x: 0, y: 0, moveu: false });
  const janela = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const tela = window.matchMedia("(min-width: 800px)");
    const arrumar = () =>
      setPecas(
        (tela.matches ? emLinha : lugares).map(([x, y], i) => ({ x, y, z: i })),
      );
    arrumar();
    tela.addEventListener("change", arrumar);
    return () => tela.removeEventListener("change", arrumar);
  }, []);

  return (
    <div className={s.mesa} data-mesa>
      {fotos.slice(0, 4).map((foto, i) => (
        <button
          key={i}
          className={s.peca}
          style={{
            left: `${pecas[i].x}%`,
            top: `${pecas[i].y}%`,
            zIndex: pecas[i].z,
            rotate: `${lugares[i][2]}deg`,
          }}
          aria-label={`Ampliar foto ${i + 1} de ${nome}`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            toque.current = { x: e.clientX, y: e.clientY, moveu: false };
            const topo = Math.max(...pecas.map((p) => p.z)) + 1;
            setPecas((l) => l.map((p, n) => (n === i ? { ...p, z: topo } : p)));
          }}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const dx = e.clientX - toque.current.x;
            const dy = e.clientY - toque.current.y;
            if (!toque.current.moveu && Math.hypot(dx, dy) < 6) return;
            const area = e.currentTarget.parentElement!.getBoundingClientRect();
            const peca = e.currentTarget;
            const limiteX = 102 - (peca.offsetWidth / area.width) * 100;
            const limiteY = 102 - (peca.offsetHeight / area.height) * 100;
            toque.current = { x: e.clientX, y: e.clientY, moveu: true };
            setPecas((l) =>
              l.map((p, n) =>
                n === i
                  ? {
                      ...p,
                      x: Math.min(limiteX, Math.max(-2, p.x + (dx / area.width) * 100),
                      ),
                      y: Math.min(limiteY, Math.max(-2, p.y + (dy / area.height) * 100),
                      ),
                    }
                  : p,
              ),
            );
          }}
          onClick={(e) => {
            if (e.detail !== 0 && toque.current.moveu) return;
            setZoom(foto);
            janela.current?.showModal();
          }}
        >
          <img src={foto} alt="" draggable={false} />
        </button>
      ))}
      <dialog
        ref={janela}
        className={s.zoom}
        onClick={() => janela.current?.close()}
      >
        {zoom && <img src={zoom} alt={`Foto ampliada de ${nome}`} />}
        <button>Fechar</button>
      </dialog>
    </div>
  );
}
