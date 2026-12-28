"use client";

import { profile } from "../data/profile";
import { useLanguage } from "../i18n/LanguageContext";
import s from "../styles/home.module.css";
import LanguageToggle from "./LanguageToggle";
import ProjectList from "./ProjectList";

export default function HomePage() {
  const { t, localize } = useLanguage();

  const cutout = (file: string, className: string) => (
    <img
      className={`${s.cutout} ${s[className]}`}
      src={`/cutouts/${file}`}
      alt=""
    />
  );

  return (
    <div className={s.page}>
      <nav className={s.menu} aria-label={t.nav.sections}>
        <a href="#about">{t.nav.about}</a>
        <a href="#work">{t.nav.work}</a>
        <a href="#contact">{t.nav.contact}</a>
        <LanguageToggle />
      </nav>

      <header id="top" className={s.hero}>
        <div className={s.collage}>
          {cutout("sewing-pattern.jpg", "pattern")}
          {cutout("fabric-scrap.png", "scrap")}
          {cutout("lace.png", "lace")}
          <div className={s.headline}>
            <p>
              {profile.name}, {localize(profile.role).toLowerCase()}
            </p>
            <h1>{t.hero.title}</h1>
            <p>2026/27</p>
          </div>
          <figure className={s.heroPhoto}>
            <img src={profile.heroPhoto} alt={profile.name} />
          </figure>
          {cutout("pin.png", "pin")}
          {cutout("ribbon-bow.webp", "ribbon")}
          {cutout("scissors.webp", "scissors")}
          {cutout("star.webp", "star")}
          <p className={s.heroTag}>
            {profile.city}
            <br />
            {profile.email}
          </p>
        </div>
      </header>

      <main>
        <section id="about" className={s.about}>
          {cutout("lace-corner.webp", "laceCorner")}
          <figure className={s.frame}>
            <img
              className={s.portrait}
              src={profile.portrait}
              alt={profile.name}
            />
            <img className={s.frameImage} src="/cutouts/frame.webp" alt="" />
          </figure>
          <article className={s.profile}>
            {cutout("clothes-peg.webp", "peg")}
            <h2>{t.about.title}</h2>
            <p>{localize(profile.bio)}</p>
            <h3>{t.about.education}</h3>
            <p>{localize(profile.education)}</p>
            <h3>{t.about.skills}</h3>
            <ul>
              {profile.skills.map((skill) => (
                <li key={skill.pt}>{localize(skill)}</li>
              ))}
            </ul>
          </article>
          {cutout("mannequin.webp", "mannequin")}
        </section>

        <section id="work" className={s.work}>
          {cutout("brushes.webp", "brushes")}
          {cutout("ribbon-spiral.webp", "spiralRibbon")}
          {cutout("ribbon-roll.webp", "ribbonRoll")}
          <h2>{t.work.title}</h2>
          <ProjectList />
        </section>

        <footer id="contact" className={s.contact}>
          <div className={s.mail}>
            {cutout("tag.webp", "mailTag")}
            <article className={s.letter}>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.message}</p>
              <nav aria-label={t.nav.contact}>
                <a href={`mailto:${profile.email}`}>{t.contact.email}</a>
                <a href={profile.instagram}>Instagram</a>
                <a href={profile.linkedin}>LinkedIn</a>
              </nav>
              <p>
                {t.contact.signOff}, {profile.name.split(" ")[0]}
              </p>
            </article>
            <div className={s.envelope} aria-hidden="true">
              <img src="/cutouts/envelope.webp" alt="" />
              <img
                className={s.envelopePocket}
                src="/cutouts/envelope.webp"
                alt=""
              />
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
