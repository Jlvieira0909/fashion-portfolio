export type Projeto = {
  titulo: string;
  ano: string;
  descricao: string;
  inspiracao: string;
  materiais: string;
  capa: string;
  fotos: string[];
};

export const projetos: Projeto[] = Array.from({ length: 7 }, (_, i) => ({
  titulo: `Projeto ${i + 1}`,
  ano: "[ano]",
  descricao: "[Conte em duas linhas o que é este projeto.]",
  inspiracao: "[De onde veio a ideia]",
  materiais: "[Tecidos e aviamentos]",
  capa: "",
  fotos: ["", "", "", ""],
}));
