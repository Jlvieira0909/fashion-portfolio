"use client";

import { useRef, useState } from "react";
import { acervo } from "./acervo";
import { projetos } from "./projetos";
import Mesa from "./Mesa";
import Slider from "./Slider";
import sl from "./slider.module.css";
import s from "./page.module.css";
import p from "./projetos.module.css";

const provisorias = [acervo.vestido, acervo.tecidos, acervo.amostraRenda, acervo.album, acervo.xale, acervo.balao, acervo.renda2];
const fundos = ["molde.jpg", "retalho.png", "renda.png", "linho.jpg"];
const prendedores = ["clipe.png", "alfinete.png", "botao.png"];

export default function Projetos() {
  const janela = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const atual = projetos[i];
  const slides = atual.fotos.map((foto, n) => {
    const [src, legenda = ""] = foto.split("|");
    return {
      src: src.trim() || provisorias[(i + n) % 7],
      legenda: legenda.trim() || (!foto && n === 0 ? "[Legenda opcional]" : ""),
    };
  });
  const abrir = (n: number) => {
    setI(n);
    janela.current?.showModal();
  };

  return (
    <>
      <ol className={p.lista}>
        {projetos.map((item, n) => (
          <li key={item.titulo} className={p.prancha}>
            <button className={p.imagem} onClick={() => abrir(n)} aria-label={`Abrir ${item.titulo}`}>
              <img className={p.fundo} src={`/recortes/${fundos[n % 4]}`} alt="" />
              <span className={p.foto}>
                <img src={item.capa || provisorias[n]} alt="" />
              </span>
              <img className={`${p.prendedor} ${p[`tipo${n % 3}`]}`} src={`/recortes/${prendedores[n % 3]}`} alt="" />
            </button>
            <div className={p.ficha}>
              <p>Ficha {n + 1} de {projetos.length}, {item.ano}</p>
              <h3>{item.titulo}</h3>
              <p className={p.texto}>{item.descricao}</p>
              <dl>
                <dt>Inspiração</dt>
                <dd>{item.inspiracao}</dd>
                <dt>Materiais</dt>
                <dd>{item.materiais}</dd>
              </dl>
              <button onClick={() => abrir(n)}>Ver o projeto</button>
            </div>
          </li>
        ))}
      </ol>

      <dialog ref={janela} className={s.janela} aria-label={atual.titulo}>
        <form method="dialog"><button>Fechar</button></form>
        <h2 className={sl.titulo}>{atual.titulo}</h2>
        <p className={sl.texto}>{atual.descricao}</p>
        <Slider key={`slider-${i}`} nome={atual.titulo} slides={slides} />
        <div className={s.abertura}>
          <p><em>Arraste as fotos pela mesa e toque para ampliar.</em></p>
          <Mesa key={i} nome={atual.titulo} fotos={slides.map((slide) => slide.src)} />
        </div>
      </dialog>
    </>
  );
}
