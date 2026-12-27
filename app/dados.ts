import { acervo } from "./acervo";

export const perfil = {
  nome: "Isadora Meyer",
  cargo: "Designer de moda",
  cidade: "Joinville, SC",
  formacao: "Design de Moda, Univille (2023–2026)",
  foto: "",
  bio: "[Escreva aqui quem é a Isadora, o que inspira o trabalho dela e o que ela busca criar.]",
  habilidades: [
    "[Habilidade 1]",
    "[Habilidade 2]",
    "[Habilidade 3]",
    "[Software 1]",
  ],
  email: "isadoralnm@gmail.com",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/in/",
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
