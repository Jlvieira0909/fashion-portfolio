import { acervo } from "./acervo";

export const perfil = {
  nome: "Isadora Meyer",
  cargo: "Designer de moda",
  cidade: "Joinville, SC",
  formacao: "Design de Moda, Univille (2023–2026)",
  foto: "/projetos/sobre.webp",
  fotoMain: "/projetos/foto-main.webp",
  bio: "Designer de moda apaixonada por criar experiências visuais e sensoriais através da moda. Com formação em Design de Moda pela Univille, busco explorar a interseção entre estética, funcionalidade e inovação em cada projeto que desenvolvo. Meu objetivo é transformar ideias em peças únicas que contem histórias e despertem emoções.",
  habilidades: [
    "Costura e modelagem",
    "Design de peças",
    "Desenho técnico",
    "Inglês fluente",
    "Fotografia",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Sistema Audaces",
  ],
  email: "isadoralnm1@gmail.com",
  instagram: "https://instagram.com/isadora_meyer",
  linkedin: "https://linkedin.com/in/isadora-meyer",
};

export type Projeto = {
  titulo: string;
  ano: string;
  descricao: string;
  capa: string;
  fotos: string[];
};

const provisorias = [
  acervo.vestido,
  acervo.tecidos,
  acervo.amostraRenda,
  acervo.album,
];

export const projetos: Projeto[] = provisorias.map((capa, i) => ({
  titulo: `Coleção ${i + 1}`,
  ano: "[ano]",
  descricao: "[Conceito, materiais e processo desta coleção.]",
  capa,
  fotos: ["", "", "", ""],
}));
