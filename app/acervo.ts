const w = (arquivo: string, largura = 960) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arquivo)}?width=${largura}`;

export const acervo = {
  papel: w("Old Paper texture.jpg"),
  clipe: "/recortes/clipe.png",
  renda: w("Edging MET DP3988 09.68.83.jpg"),
  renda2: w("Edging MET DP5031 06.612.jpg"),
  amostraRenda: w("Lace sampler MET DP738 08.65.jpg"),
  album: w("Manuscript album of designs for lace and embroidery MET DP356660.jpg"),
  tecidos: w("Samples MET 68798.jpg"),
  xale: w("1799-red-shawl.jpg", 500),
  balao: w("1798-balloon-henri.jpg", 500),
  vestido: w("Evening dress MET 61.103.57 CP3.jpg"),
};
