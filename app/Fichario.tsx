"use client";

import { useRef, useState } from "react";
import { acervo } from "./acervo";
import { perfil, projetos } from "./dados";
import Mesa from "./Mesa";
import s from "./fichario.module.css";

const provisorias = [acervo.vestido, acervo.tecidos, acervo.amostraRenda, acervo.album];
const experiencias = ["[Cargo, lugar e período]", "[Desfile ou evento]", "[Projeto da faculdade]"];

export default function Fichario() {
  const [aberto, setAberto] = useState(false);
  const [pagina, setPagina] = useState(0);
  const inicio = useRef<number | null>(null);

  const paginas = [
    {
      aba: "Sobre",
      corpo: (
        <div className={s.dupla}>
          <figure className={s.polaroid}>
            <img src={perfil.foto || acervo.xale} alt={perfil.foto ? perfil.nome : "Imagem provisória"} />
          </figure>
          <div>
            <h2>Sobre mim</h2>
            <p>{perfil.bio}</p>
            <p className={s.rubrica}>({perfil.nome})</p>
          </div>
        </div>
      ),
    },
    {
      aba: "Trajetória",
      corpo: (
        <div className={s.dupla}>
          <div className={s.recibo}>
            <strong>{perfil.nome}</strong>
            <p>{perfil.cargo}, {perfil.cidade}</p>
            <ul>{perfil.habilidades.map((h) => <li key={h}>{h}</li>)}</ul>
            <p>Obrigada pela visita</p>
          </div>
          <div>
            <h2>Experiência</h2>
            {experiencias.map((e) => <p key={e}>{e}</p>)}
            <h3>Formação</h3>
            <p>{perfil.formacao}</p>
          </div>
        </div>
      ),
    },
    ...projetos.map((p) => ({
      aba: p.titulo,
      corpo: (
        <div className={s.dupla}>
          <div>
            <h2>{p.titulo}</h2>
            <p>({p.ano})</p>
            <p>{p.descricao}</p>
            <p className={s.dica}>Arraste as fotos pela mesa. Toque em uma para ampliar.</p>
          </div>
          <Mesa nome={p.titulo} fotos={p.fotos.map((f, i) => f || provisorias[i % 4])} />
        </div>
      ),
    })),
    {
      aba: "Contato",
      corpo: (
        <div className={s.selo}>
          <h2>Me escreva</h2>
          <a href={`mailto:${perfil.email}`}>E-mail</a>
          <a href={perfil.instagram}>Instagram</a>
          <a href={perfil.linkedin}>LinkedIn</a>
        </div>
      ),
    },
  ];

  const ir = (n: number) => setPagina(Math.min(paginas.length - 1, Math.max(0, n)));

  return (
    <main
      className={s.cena}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") ir(pagina + 1);
        if (e.key === "ArrowLeft") ir(pagina - 1);
      }}
    >
      <img className={s.rendaFundo} src={acervo.amostraRenda} alt="" />
      {!aberto ? (
        <button className={s.envelope} onClick={() => setAberto(true)}>
          <span className={s.titulo}>Portfólio</span>
          <span>{perfil.nome}, designer de moda</span>
          <span className={s.lacre}>Abrir</span>
        </button>
      ) : (
        <div className={s.fichario}>
          <nav className={s.abas} aria-label="Páginas">
            {paginas.map((p, i) => (
              <button key={p.aba} aria-current={i === pagina ? "page" : undefined} onClick={() => ir(i)}>
                {p.aba}
              </button>
            ))}
          </nav>
          <div className={s.argolas} aria-hidden="true">
            <i /><i /><i /><i /><i />
          </div>
          <div
            className={s.pilha}
            onPointerDown={(e) => {
              inicio.current = (e.target as Element).closest("[data-mesa], a") ? null : e.clientX;
            }}
            onPointerUp={(e) => {
              if (inicio.current === null) return;
              const d = e.clientX - inicio.current;
              if (Math.abs(d) > 60) ir(pagina + (d < 0 ? 1 : -1));
            }}
          >
            {paginas.map((p, i) => (
              <section
                key={p.aba}
                className={`${s.folha} ${i < pagina ? s.virada : ""} ${i > pagina ? s.abaixo : ""}`}
                style={{ zIndex: paginas.length - i }}
                inert={i !== pagina}
                aria-label={p.aba}
              >
                {p.corpo}
              </section>
            ))}
          </div>
          <div className={s.passos}>
            <button onClick={() => ir(pagina - 1)} disabled={pagina === 0}>Voltar</button>
            <span aria-live="polite">{pagina + 1} de {paginas.length}</span>
            <button onClick={() => ir(pagina + 1)} disabled={pagina === paginas.length - 1}>Virar página</button>
          </div>
        </div>
      )}
    </main>
  );
}
