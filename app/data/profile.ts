import type { Localized } from "../i18n/languages";

export const profile = {
  name: "Isadora Meyer",
  role: { pt: "Designer de moda", en: "Fashion designer" },
  city: "Joinville, SC",
  education: {
    pt: "Design de Moda, Univille (2023–2026)",
    en: "Fashion Design, Univille (2023–2026)",
  },
  portrait: "/projects/about.webp",
  heroPhoto: "/projects/hero.webp",
  bio: {
    pt: "Designer de moda apaixonada por criar experiências visuais e sensoriais através da moda. Com formação em Design de Moda pela Univille, busco explorar a interseção entre estética, funcionalidade e inovação em cada projeto que desenvolvo. Meu objetivo é transformar ideias em peças únicas que contem histórias e despertem emoções.",
    en: "A fashion designer passionate about creating visual and sensory experiences through fashion. With a degree in Fashion Design from Univille, I explore the intersection of aesthetics, functionality and innovation in every project I develop. My goal is to turn ideas into unique pieces that tell stories and stir emotions.",
  },
  skills: [
    { pt: "Costura e modelagem", en: "Sewing and pattern making" },
    { pt: "Design de peças", en: "Garment design" },
    { pt: "Desenho técnico", en: "Technical drawing" },
    { pt: "Inglês fluente", en: "Fluent English" },
    { pt: "Fotografia", en: "Photography" },
    { pt: "Adobe Photoshop", en: "Adobe Photoshop" },
    { pt: "Adobe Illustrator", en: "Adobe Illustrator" },
    { pt: "Sistema Audaces", en: "Audaces software" },
  ] satisfies Localized[],
  email: "isadoralnm1@gmail.com",
  instagram: "https://instagram.com/isadora_meyer",
  linkedin: "https://linkedin.com/in/isadora-meyer",
};
