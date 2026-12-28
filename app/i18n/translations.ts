import type { Language } from "./languages";

const pt = {
  documentTitle: "Isadora Meyer | Designer de moda",
  languageSwitch: "Idioma",
  nav: {
    sections: "Seções",
    about: "Sobre",
    work: "Trabalhos",
    contact: "Contato",
  },
  hero: { title: "Portfólio" },
  about: {
    title: "Sobre mim",
    education: "Formação",
    skills: "Habilidades",
  },
  work: { title: "Coleções" },
  project: {
    open: (name: string) => `Abrir ${name}`,
    view: "Ver o projeto",
    inspiration: "Inspiração",
    materials: "Materiais",
    close: "Fechar",
    downloadReport: "Baixar o relatório (PDF, 17 MB)",
    readReport: "Ler o relatório",
    tableHint: "Arraste as fotos pela mesa e toque para ampliar.",
  },
  slider: {
    carousel: "carrossel",
    photos: (name: string) => `Fotos de ${name}`,
    photo: (index: number, name: string) => `Foto ${index} de ${name}`,
    previous: "Anterior",
    next: "Próxima",
    position: (current: number, total: number) => `${current} de ${total}`,
  },
  table: {
    enlarge: (index: number, name: string) =>
      `Ampliar foto ${index} de ${name}`,
    enlarged: (name: string) => `Foto ampliada de ${name}`,
  },
  contact: {
    title: "Vamos conversar?",
    message:
      "Obrigada por chegar até aqui. Se algum trabalho chamou sua atenção, entre em contato!",
    email: "E-mail",
    signOff: "Com carinho",
  },
};

const en: typeof pt = {
  documentTitle: "Isadora Meyer | Fashion Designer",
  languageSwitch: "Language",
  nav: {
    sections: "Sections",
    about: "About",
    work: "Work",
    contact: "Contact",
  },
  hero: { title: "Portfolio" },
  about: {
    title: "About me",
    education: "Education",
    skills: "Skills",
  },
  work: { title: "Collections" },
  project: {
    open: (name) => `Open ${name}`,
    view: "View project",
    inspiration: "Inspiration",
    materials: "Materials",
    close: "Close",
    downloadReport: "Download the report (PDF, 17 MB, in Portuguese)",
    readReport: "Read the report",
    tableHint: "Drag the photos around the table and tap to enlarge.",
  },
  slider: {
    carousel: "carousel",
    photos: (name) => `Photos of ${name}`,
    photo: (index, name) => `Photo ${index} of ${name}`,
    previous: "Previous",
    next: "Next",
    position: (current, total) => `${current} of ${total}`,
  },
  table: {
    enlarge: (index, name) => `Enlarge photo ${index} of ${name}`,
    enlarged: (name) => `Enlarged photo of ${name}`,
  },
  contact: {
    title: "Shall we talk?",
    message:
      "Thank you for making it this far. If any of my work caught your eye, get in touch!",
    email: "Email",
    signOff: "With love",
  },
};

export const translations: Record<Language, typeof pt> = { pt, en };
