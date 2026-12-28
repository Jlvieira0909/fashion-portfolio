import type { Localized } from "../i18n/languages";

// a plain path, or a path with a caption shown under the photo
export type Photo = string | { src: string; caption: Localized };

export type Project = {
  id: string;
  title: Localized;
  category: Localized;
  summary: Localized;
  description: Localized[];
  inspiration: Localized;
  materials?: Localized;
  report?: string;
  cover: string;
  photos: Photo[];
};

export const projects: Project[] = [
  {
    id: "ethereal-wave",
    title: { pt: "Ethereal Wave", en: "Ethereal Wave" },
    category: {
      pt: "Trabalho de conclusão de curso",
      en: "Final graduation project",
    },
    summary: {
      pt: "Coleção conceitual feminina que explora a conexão entre música, corpo e emoção.",
      en: "A conceptual womenswear collection exploring the connection between music, body and emotion.",
    },
    description: [
      {
        pt: "Coleção conceitual feminina inspirada no ethereal wave, subgênero da música alternativa associada à cena pós-punk, explora a conexão entre música, corpo e emoção. A partir de elementos como fluidez, transparência, sobreposição e textura, a proposta transforma sensações de sonho, melancolia e mistério em uma linguagem visual etérea e experimental. Voltada ao público feminino alternativo, gótico e underground, a coleção transforma o ato de vestir em uma experiência sensorial. Assim, a roupa deixa de apenas vestir o corpo e passa a funcionar como uma representação física de ouvir o ethereal wave.",
        en: "A conceptual womenswear collection inspired by ethereal wave, an alternative music subgenre linked to the post-punk scene, exploring the connection between music, body and emotion. Through elements such as fluidity, transparency, layering and texture, the project turns feelings of dream, melancholy and mystery into an ethereal, experimental visual language. Aimed at alternative, gothic and underground women, the collection turns getting dressed into a sensory experience. Clothing no longer just covers the body and becomes a physical representation of listening to ethereal wave.",
      },
    ],
    inspiration: {
      pt: "Ethereal wave, subgênero da música alternativa associado à cena pós-punk",
      en: "Ethereal wave, an alternative music subgenre linked to the post-punk scene",
    },
    report: "/projects/ethereal-wave/ethereal-wave-report.pdf",
    cover: "/projects/ethereal-wave/01.webp",
    photos: [
      "/projects/ethereal-wave/01.webp",
      "/projects/ethereal-wave/02.webp",
      "/projects/ethereal-wave/03.webp",
      "/projects/ethereal-wave/04.webp",
      "/projects/ethereal-wave/05.webp",
      "/projects/ethereal-wave/06.webp",
      "/projects/ethereal-wave/07.webp",
      "/projects/ethereal-wave/08.webp",
      "/projects/ethereal-wave/09.webp",
      "/projects/ethereal-wave/10.webp",
      "/projects/ethereal-wave/11.webp",
      "/projects/ethereal-wave/12.webp",
      "/projects/ethereal-wave/13.webp",
      "/projects/ethereal-wave/14.webp",
      "/projects/ethereal-wave/15.webp",
      "/projects/ethereal-wave/16.webp",
      "/projects/ethereal-wave/17.webp",
      "/projects/ethereal-wave/18.webp",
      "/projects/ethereal-wave/19.webp",
      "/projects/ethereal-wave/20.webp",
      "/projects/ethereal-wave/21.webp",
      "/projects/ethereal-wave/22.webp",
      "/projects/ethereal-wave/23.webp",
      "/projects/ethereal-wave/24.webp",
      "/projects/ethereal-wave/25.webp",
      "/projects/ethereal-wave/26.webp",
      "/projects/ethereal-wave/27.webp",
      "/projects/ethereal-wave/28.webp",
      "/projects/ethereal-wave/29.webp",
      "/projects/ethereal-wave/30.webp",
      "/projects/ethereal-wave/31.webp",
    ],
  },
  {
    id: "sketches",
    title: { pt: "Croquis", en: "Sketches" },
    category: {
      pt: "Desenhos da coleção Ethereal Wave",
      en: "Drawings for the Ethereal Wave collection",
    },
    summary: {
      pt: "Os croquis foram desenvolvidos com foco no público feminino de estética alternativa, gótica e underground, buscando transmitir a atmosfera etérea, melancólica e misteriosa do gênero musical Ethereal Wave.",
      en: "The sketches were designed for women with an alternative, gothic and underground aesthetic, seeking to convey the ethereal, melancholic and mysterious atmosphere of the Ethereal Wave music genre.",
    },
    description: [
      {
        pt: "Os croquis foram desenvolvidos com foco no público feminino de estética alternativa, gótica e underground, buscando transmitir a atmosfera etérea, melancólica e misteriosa do gênero musical Ethereal Wave. Para isso, foram explorados elementos como fluidez, transparência, sobreposições e diferentes texturas, traduzindo as características sonoras e visuais do gênero em elementos físicos do vestuário. As modelagens e silhuetas apresentaram volumes, formas e construções diferenciadas, contribuindo para a expressão do conceito da coleção. Todos os looks foram elaborados mantendo uma unidade estética e uma linguagem visual coerente com as referências propostas.",
        en: "The sketches were designed for women with an alternative, gothic and underground aesthetic, seeking to convey the ethereal, melancholic and mysterious atmosphere of the Ethereal Wave music genre. To achieve this, elements such as fluidity, transparency, layering and different textures were explored, translating the sound and visual qualities of the genre into physical elements of clothing. The patterns and silhouettes feature distinctive volumes, shapes and constructions that help express the concept of the collection. All looks were designed to keep a unified aesthetic and a visual language consistent with the chosen references.",
      },
    ],
    inspiration: {
      pt: "O gênero musical Ethereal Wave",
      en: "The Ethereal Wave music genre",
    },
    cover: "/projects/sketches/04.webp",
    photos: [
      "/projects/sketches/01.webp",
      "/projects/sketches/02.webp",
      "/projects/sketches/03.webp",
      "/projects/sketches/04.webp",
      "/projects/sketches/05.webp",
      "/projects/sketches/06.webp",
      "/projects/sketches/07.webp",
      "/projects/sketches/08.webp",
      "/projects/sketches/09.webp",
      "/projects/sketches/10.webp",
    ],
  },
  {
    id: "fashion-revolution",
    title: { pt: "Fashion Revolution", en: "Fashion Revolution" },
    category: {
      pt: "Projeto acadêmico em equipe",
      en: "Academic team project",
    },
    summary: {
      pt: "Projeto acadêmico em equipe desenvolvido para a Semana de Fashion Revolution, com foco no reaproveitamento de materiais e na criação de peças a partir de jeans destinados ao descarte e retalhos.",
      en: "An academic team project developed for Fashion Revolution Week, focused on reusing materials and creating garments from discarded jeans and fabric offcuts.",
    },
    description: [
      {
        pt: "Projeto acadêmico em equipe desenvolvido para a Semana de Fashion Revolution, com foco no reaproveitamento de materiais e na criação de peças a partir de jeans destinados ao descarte e retalhos. A equipe foi dividida em duplas, sendo responsável pelo desenvolvimento de uma jaqueta e uma saia. O processo envolveu pesquisa de referências, elaboração de esboços, planejamento da execução, medição da modelo e desenvolvimento dos moldes em papel seda e papel kraft. Para a confecção, foram realizados o corte dos jeans, a seleção e separação de bolsos, cós e etiquetas e, posteriormente, diferentes combinações dos elementos para definir a composição final das peças, valorizando o reuso e a transformação do material.",
        en: "An academic team project developed for Fashion Revolution Week, focused on reusing materials and creating garments from discarded jeans and fabric offcuts. The team was split into pairs, each responsible for developing a jacket and a skirt. The process involved reference research, sketching, production planning, taking the model's measurements and drafting patterns on tissue and kraft paper. To make the pieces, the jeans were cut, pockets, waistbands and labels were selected and separated, and different combinations of these elements were then tried to define the final composition, highlighting the reuse and transformation of the material.",
      },
    ],
    inspiration: {
      pt: "Reaproveitamento de materiais",
      en: "Reusing materials",
    },
    materials: {
      pt: "Jeans destinados ao descarte e retalhos",
      en: "Discarded jeans and fabric offcuts",
    },
    cover: "/projects/fashion-revolution/12.webp",
    photos: [
      "/projects/fashion-revolution/04.webp",
      "/projects/fashion-revolution/19.webp",
      "/projects/fashion-revolution/11.webp",
      "/projects/fashion-revolution/12.webp",
      "/projects/fashion-revolution/13.webp",
      "/projects/fashion-revolution/14.webp",
      "/projects/fashion-revolution/15.webp",
      "/projects/fashion-revolution/16.webp",
      "/projects/fashion-revolution/01.webp",
      "/projects/fashion-revolution/03.webp",
      "/projects/fashion-revolution/21.webp",
      "/projects/fashion-revolution/02.webp",
      "/projects/fashion-revolution/17.webp",
      "/projects/fashion-revolution/20.webp",
    ],
  },
  {
    id: "feeling-feminine",
    title: { pt: "Sentindo Feminino", en: "Sentindo Feminino" },
    category: {
      pt: "Revista e editorial, em equipe",
      en: "Magazine and editorial, team project",
    },
    summary: {
      pt: "Projeto integrador acadêmico em equipe que resultou na criação de um editorial e de uma revista, tendo como conceito central as diversas faces de ser mulher.",
      en: "An academic integration team project that resulted in an editorial and a magazine, built around the many faces of being a woman.",
    },
    description: [
      {
        pt: "Projeto integrador acadêmico em equipe que resultou na criação de um editorial e de uma revista, tendo como conceito central as diversas faces de ser mulher. A proposta foi construída de maneira simbólica e aprofundada, explorando diferentes sentimentos, fragmentos, histórias, acontecimentos, dores e experiências que fazem parte da vivência feminina. A partir de pesquisas e desenvolvimento conceitual, o projeto buscou traduzir visualmente a complexidade e a multiplicidade dessas experiências, utilizando a linguagem editorial para criar uma narrativa que representasse as diferentes formas de existir, sentir e se expressar enquanto mulher.",
        en: "An academic integration team project that resulted in an editorial and a magazine, built around the many faces of being a woman. The concept was developed in a symbolic, in-depth way, exploring different feelings, fragments, stories, events, pains and experiences that are part of women's lives. Based on research and concept development, the project sought to visually translate the complexity and multiplicity of these experiences, using editorial language to create a narrative representing the different ways of existing, feeling and expressing oneself as a woman.",
      },
    ],
    inspiration: {
      pt: "As diversas faces de ser mulher",
      en: "The many faces of being a woman",
    },
    cover: "/projects/feeling-feminine/01.webp",
    photos: [
      "/projects/feeling-feminine/01.webp",
      "/projects/feeling-feminine/02.webp",
      "/projects/feeling-feminine/03.webp",
      "/projects/feeling-feminine/04.webp",
      "/projects/feeling-feminine/05.webp",
      "/projects/feeling-feminine/06.webp",
      "/projects/feeling-feminine/07.webp",
      "/projects/feeling-feminine/08.webp",
      "/projects/feeling-feminine/09.webp",
      "/projects/feeling-feminine/10.webp",
      "/projects/feeling-feminine/11.webp",
    ],
  },
  {
    id: "barbie-project",
    title: { pt: "Projeto Barbie", en: "Barbie Project" },
    category: {
      pt: "John John e Barbie, em equipe",
      en: "John John and Barbie, team project",
    },
    summary: {
      pt: "Projeto acadêmico em equipe, desenvolvido no Projeto Integrador das disciplinas, a partir da união de referências da marca John John com o universo do filme Barbie (2023).",
      en: "An academic team project, developed in the course's integration project, combining references from the John John brand with the world of the Barbie film (2023).",
    },
    description: [
      {
        pt: "Projeto acadêmico em equipe, desenvolvido no Projeto Integrador das disciplinas, a partir da união de referências da marca John John com o universo do filme Barbie (2023). A coleção, composta por 10 looks, teve como inspiração a cena da festa da Barbie, explorando a ideia de uma noite de festas em Barbieland. A proposta buscou desenvolver peças para eventos que equilibrassem estética, conforto e praticidade, permitindo liberdade de movimento para atividades como a dança. Durante o projeto foram realizadas pesquisas de referências, construção do conceito, desenvolvimento da coleção e acompanhamento das etapas de criação e execução.",
        en: "An academic team project, developed in the course's integration project, combining references from the John John brand with the world of the Barbie film (2023). The 10-look collection was inspired by Barbie's party scene, exploring the idea of a night out in Barbieland. The goal was to design event wear balancing aesthetics, comfort and practicality, allowing freedom of movement for activities such as dancing. The project included reference research, concept building, collection development and following the stages of design and production.",
      },
    ],
    inspiration: {
      pt: "A cena da festa do filme Barbie (2023)",
      en: "The party scene from the Barbie film (2023)",
    },
    cover: "/projects/barbie-project/01.webp",
    photos: [
      "/projects/barbie-project/01.webp",
      "/projects/barbie-project/02.webp",
      "/projects/barbie-project/03.webp",
      "/projects/barbie-project/04.webp",
      "/projects/barbie-project/05.webp",
      "/projects/barbie-project/06.webp",
      "/projects/barbie-project/07.webp",
      "/projects/barbie-project/08.webp",
    ],
  },
  {
    id: "dystopian-brazil",
    title: { pt: "Brasil Distópico", en: "Dystopian Brazil" },
    category: {
      pt: "Desfile da turma, individual",
      en: "Class fashion show, individual project",
    },
    summary: {
      pt: "Projeto integrador acadêmico individual desenvolvido para o desfile da turma, tendo como conceito central um Brasil distópico.",
      en: "An individual academic integration project developed for the class fashion show, built around the concept of a dystopian Brazil.",
    },
    description: [
      {
        pt: "Projeto integrador acadêmico individual desenvolvido para o desfile da turma, tendo como conceito central um Brasil distópico.",
        en: "An individual academic integration project developed for the class fashion show, built around the concept of a dystopian Brazil.",
      },
      {
        pt: "A proposta consistiu na criação e desenvolvimento de um look autoral que explorasse a relação entre um futuro distópico, a transformação da sociedade e a natureza. A partir de uma visão futurista do Brasil, o projeto buscou traduzir visualmente contrastes entre tecnologia, modernidade, degradação ambiental e elementos naturais.",
        en: "The project consisted of creating and developing an original look exploring the relationship between a dystopian future, the transformation of society and nature. From a futuristic view of Brazil, it sought to visually translate contrasts between technology, modernity, environmental degradation and natural elements.",
      },
      {
        pt: "O desenvolvimento do look envolveu a interpretação do tema, experimentação estética e construção de uma identidade visual que representasse esse possível cenário futurista, explorando formas, materiais, texturas e silhuetas contemporâneas.",
        en: "Developing the look involved interpreting the theme, aesthetic experimentation and building a visual identity to represent this possible futuristic scenario, exploring contemporary shapes, materials, textures and silhouettes.",
      },
    ],
    inspiration: {
      pt: "Um Brasil distópico: futuro, sociedade e natureza",
      en: "A dystopian Brazil: future, society and nature",
    },
    cover: "/projects/dystopian-brazil/08.webp",
    photos: [
      "/projects/dystopian-brazil/01.webp",
      "/projects/dystopian-brazil/03.webp",
      "/projects/dystopian-brazil/02.webp",
      "/projects/dystopian-brazil/04.webp",
      "/projects/dystopian-brazil/05.webp",
      "/projects/dystopian-brazil/06.webp",
      "/projects/dystopian-brazil/07.webp",
      "/projects/dystopian-brazil/08.webp",
      "/projects/dystopian-brazil/09.webp",
      "/projects/dystopian-brazil/10.webp",
    ],
  },
  {
    id: "photography-classes",
    title: { pt: "Aulas Fotográficas", en: "Photography Classes" },
    category: { pt: "Disciplina de Fotografia", en: "Photography course" },
    summary: {
      pt: "Conjunto de exercícios práticos desenvolvidos durante as aulas de Fotografia, explorando diferentes técnicas, linguagens e possibilidades de expressão visual.",
      en: "A set of practical exercises developed during Photography classes, exploring different techniques, languages and possibilities of visual expression.",
    },
    description: [
      {
        pt: "Conjunto de exercícios práticos desenvolvidos durante as aulas de Fotografia, explorando diferentes técnicas, linguagens e possibilidades de expressão visual.",
        en: "A set of practical exercises developed during Photography classes, exploring different techniques, languages and possibilities of visual expression.",
      },
      {
        pt: "As atividades envolveram uma releitura fotográfica de uma obra de Caravaggio, explorando o uso dramático da luz e sombra, composição e referências à pintura clássica. Também foram realizados experimentos com a técnica de Light Painting, utilizando a luz como elemento de construção da imagem.",
        en: "The activities included a photographic reinterpretation of a work by Caravaggio, exploring the dramatic use of light and shadow, composition and references to classical painting. There were also experiments with light painting, using light as a building element of the image.",
      },
      {
        pt: "O projeto contemplou ainda fotografias de objetos e composições de natureza-morta, incluindo uma garrafa de soju, frutas e joias, trabalhando enquadramento, iluminação, textura e valorização estética dos elementos. Além disso, foram desenvolvidos estudos de retratos, explorando expressão, pose, luz e composição.",
        en: "The project also covered photographs of objects and still life compositions, including a bottle of soju, fruit and jewellery, working on framing, lighting, texture and the aesthetic value of each element. Portrait studies were developed too, exploring expression, pose, light and composition.",
      },
      {
        pt: "As experimentações proporcionaram o contato com diferentes abordagens fotográficas, desenvolvendo o olhar artístico, a percepção visual e o domínio da iluminação como ferramenta narrativa e estética.",
        en: "These experiments provided contact with different photographic approaches, developing an artistic eye, visual perception and command of lighting as a narrative and aesthetic tool.",
      },
    ],
    inspiration: {
      pt: "Caravaggio, light painting, natureza-morta e retrato",
      en: "Caravaggio, light painting, still life and portraiture",
    },
    cover: "/projects/photography-classes/13.webp",
    photos: [
      "/projects/photography-classes/01.webp",
      "/projects/photography-classes/02.webp",
      "/projects/photography-classes/03.webp",
      "/projects/photography-classes/04.webp",
      "/projects/photography-classes/05.webp",
      "/projects/photography-classes/06.webp",
      "/projects/photography-classes/07.webp",
      "/projects/photography-classes/08.webp",
      "/projects/photography-classes/09.webp",
      "/projects/photography-classes/11.webp",
      "/projects/photography-classes/12.webp",
      "/projects/photography-classes/13.webp",
    ],
  },
];
