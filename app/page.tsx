import { acervo } from "./acervo";
import { perfil } from "./dados";
import Projetos from "./Projetos";
import s from "./page.module.css";

export default function Home() {
  const foto = perfil.foto || acervo.xale;

  const r = (n: string, c: string) => (
    <img className={`${s.obj} ${s[c]}`} src={`/recortes/${n}`} alt="" />
  );

  return (
    <div className={s.pagina}>
      <nav className={s.menu} aria-label="Seções">
        <a href="#sobre">Sobre</a>
        <a href="#trabalhos">Trabalhos</a>
        <a href="#contato">Contato</a>
      </nav>

      <header className={s.atelie}>
        <div className={s.arranjo}>
          {r("molde.jpg", "molde")}
          {r("retalho.png", "retalho1")}
          {r("renda.png", "renda1")}
          <div className={s.titulo}>
            <p>
              {perfil.nome}, {perfil.cargo.toLowerCase()}
            </p>
            <h1>Portfólio</h1>
            <p>2026</p>
          </div>
          <figure className={s.presa}>
            <img
              src={foto}
              alt={perfil.foto ? perfil.nome : "Imagem provisória"}
            />
          </figure>
          {r("alfinete.png", "alfinete1")}
          <p className={s.etiqueta}>
            {perfil.cidade}
            <br />
            {perfil.email}
          </p>
        </div>
      </header>

      <main>
        <section id="sobre" className={s.sobre}>
          {r("renda.png", "renda2")}
          <article className={s.pagEsq}>
            <h2>Sobre</h2>
            <p>{perfil.bio}</p>
            <h3>Formação</h3>
            <p>{perfil.formacao}</p>
          </article>
          <figure className={s.instantanea}>
            {r("clipe.png", "clipe1")}
            <img src={foto} alt="" />
          </figure>
          <article className={s.pagDir}>
            <h3>Habilidades</h3>
            {perfil.habilidades.map((h) => (
              <p key={h}>{h}</p>
            ))}
            <h2>mim</h2>
          </article>
        </section>

        <section id="trabalhos" className={s.trabalhos}>
          <h2>Coleções</h2>
          <Projetos />
        </section>

        <footer id="contato" className={s.contato}>
          {r("renda.png", "renda3")}
          <article>
            <h2>Vamos conversar?</h2>
            <a href={`mailto:${perfil.email}`}>E-mail</a>
            <a href={perfil.instagram}>Instagram</a>
            <a href={perfil.linkedin}>LinkedIn</a>
          </article>
        </footer>
      </main>
    </div>
  );
}
