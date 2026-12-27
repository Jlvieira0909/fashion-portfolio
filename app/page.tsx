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

      <header id="topo" className={s.atelie}>
        <div className={s.arranjo}>
          {r("molde.jpg", "molde")}
          {r("retalho.png", "retalho1")}
          {r("renda.png", "renda1")}
          <div className={s.titulo}>
            <p>
              {perfil.nome}, {perfil.cargo.toLowerCase()}
            </p>
            <h1>Portfólio</h1>
            <p>2026/27</p>
          </div>
          <figure className={s.presa}>
            <img src={perfil.fotoMain} alt={perfil.foto ? perfil.nome : ""} />
          </figure>
          {r("alfinete.png", "alfinete1")}
          {r("fita-laco.webp", "laco")}
          {r("tesoura.webp", "tesoura")}
          {r("estrela.webp", "estrela1")}
          <p className={s.etiqueta}>
            {perfil.cidade}
            <br />
            {perfil.email}
          </p>
        </div>
      </header>

      <main>
        <section id="sobre" className={s.sobre}>
          {r("renda-canto.webp", "canto")}
          <figure className={s.moldura}>
            <img
              className={s.retrato}
              src={foto}
              alt={perfil.foto ? perfil.nome : "Imagem provisória"}
            />
            <img className={s.aro} src="/recortes/moldura.webp" alt="" />
          </figure>
          <article className={s.perfil}>
            {r("prendedor.webp", "prendedor")}
            <h2>Sobre mim</h2>
            <p>{perfil.bio}</p>
            <h3>Formação</h3>
            <p>{perfil.formacao}</p>
            <h3>Habilidades</h3>
            <ul>
              {perfil.habilidades.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </article>
          {r("manequim.webp", "manequim")}
        </section>

        <section id="trabalhos" className={s.trabalhos}>
          {r("pinceis.webp", "pinceis")}
          {r("fita-espiral.webp", "espiral")}
          {r("fita-rolo.webp", "rolo")}
          <h2>Coleções</h2>
          <Projetos />
        </section>

        <footer id="contato" className={s.contato}>
          <div className={s.correio}>
            {r("etiqueta.webp", "tag")}
            <article className={s.carta}>
              <h2>Vamos conversar?</h2>
              <p>
                Obrigada por chegar até aqui. Se algum trabalho chamou sua
                atenção, entre em contato!
              </p>
              <nav aria-label="Contato">
                <a href={`mailto:${perfil.email}`}>E-mail</a>
                <a href={perfil.instagram}>Instagram</a>
                <a href={perfil.linkedin}>LinkedIn</a>
              </nav>
              <p>Com carinho, {perfil.nome.split(" ")[0]}</p>
            </article>
            <div className={s.envelope} aria-hidden="true">
              <img src="/recortes/envelope.webp" alt="" />
              <img className={s.bolso} src="/recortes/envelope.webp" alt="" />
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
