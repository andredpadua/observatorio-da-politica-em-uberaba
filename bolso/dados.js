/* No seu bolso, Uberaba. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, taxas, água e combustível na cidade, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 6", "detalhe": "No cartão. Em dinheiro, R$ 7. Antes eram R$ 5,50 e R$ 6.", "fonte": "Diário do Transporte", "url": "https://diariodotransporte.com.br/2026/04/05/tarifas-de-onibus-em-uberaba-mg-estao-mais-caras-a-partir-deste-domingo-05/", "periodo": "Desde 5/4/2026"},
  {"rotulo": "Alta do índice das taxas e multas", "valor": "14,13%", "detalhe": "A Unidade Fiscal do Município, que serve de base para taxas e multas da Prefeitura, passa a R$ 544,74.", "fonte": "JM Online", "url": "https://jmonline.com.br/politica/ufm-de-uberaba-sobe-14-13-e-passa-a-r-544-74-em-2027-1.696228", "periodo": "A partir de 1º/1/2027"},
  {"rotulo": "Correção do IPTU", "valor": "pela inflação", "detalhe": "O índice estava em 4,64% em 12 meses no começo de dezembro. O percentual final sai com o fechamento do ano. Quem tem árvore na calçada e aderiu ao IPTU Verde até 28 de dezembro ganha 5% de desconto.", "fonte": "JM Online", "url": "https://jmonline.com.br/politica/iptu-tera-correc-o-pela-inflac-o-em-2027-e-mantem-desconto-por-arvores-1.691278", "periodo": "IPTU 2027"},
  {"rotulo": "Desconto no IPTU", "valor": "até 20%", "detalhe": "Foi a regra de 2026: 15% para quem pagou até 9 de abril, à vista ou em até três vezes, e mais 5% para quem tem árvore na calçada e aderiu ao IPTU Verde.", "fonte": "Folha de Uberaba", "url": "https://www.folhauberaba.com.br/prefeitura-de-uberaba-libera-guias-do-iptu-2026-com-desconto-de-ate-20/", "periodo": "IPTU 2026"},
  {"rotulo": "Reajuste da conta de água", "valor": "12%", "detalhe": "Aumento da Codau em todas as faixas de consumo. O esgoto custa 95% do valor da água.", "fonte": "JM Online", "url": "https://jmonline.com.br/colunas/falandoserio/aumento-para-agua-e-esgoto-entra-em-vigor-no-dia-da-mentira-mas-e-verdade-1.606266", "periodo": "Desde 1º/4/2026"},
  {"rotulo": "Reajuste da taxa de lixo", "valor": "2,13%", "detalhe": "A concessionária S Ambiental tinha pedido 5,95%. O índice foi definido pela agência reguladora.", "fonte": "JM Online", "url": "https://jmonline.com.br/colunas/falandoserio/taxa-de-lixo-concessionaria-pede-reequilibrio-de-5-95-mas-reajuste-e-menor-1.695401", "periodo": "A partir de 11/1/2027"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,05", "detalhe": "Preço médio em 13 postos, de R$ 5,67 a R$ 6,59. O etanol sai em média por R$ 4,22.", "fonte": "ANP, via Atlas Público", "url": "https://atlaspublico.com.br/infograficos/precos-do-combustivel/mg/uberaba", "periodo": "14 a 18/12/2026"}
 ],
 "agenda": [
  {"data": "2026-12-28", "rotulo": "28 dez 2026", "evento": "Último dia para aderir ao IPTU Verde, que dá 5% de desconto a quem tem árvore na calçada.", "fonte": "JM Online", "url": "https://jmonline.com.br/politica/iptu-tera-correc-o-pela-inflac-o-em-2027-e-mantem-desconto-por-arvores-1.691278"},
  {"data": "2027-01-01", "rotulo": "1 jan 2027", "evento": "Índice das taxas e multas municipais sobe 14,13%.", "fonte": "JM Online", "url": "https://jmonline.com.br/politica/ufm-de-uberaba-sobe-14-13-e-passa-a-r-544-74-em-2027-1.696228"},
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Retomada prevista da greve dos ônibus, suspensa nas festas de fim de ano.", "fonte": "JM Online", "url": "https://www.jmonline.com.br/cidade/greve-dos-onibus-em-uberaba-e-suspensa-no-natal-e-sera-retomada-em-janeiro-1.696319"},
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-01-07", "rotulo": "7 jan 2027", "evento": "Audiência de conciliação da greve dos ônibus na Justiça do Trabalho, às 14h.", "fonte": "JM Online", "url": "https://jmonline.com.br/cidade/greve-dos-onibus-continua-sem-previs-o-de-fim-e-mantem-frota-reduzida-em-uberaba-1.695928"},
  {"data": "2027-01-11", "rotulo": "11 jan 2027", "evento": "Taxa de lixo pode subir 2,13% a partir desta data.", "fonte": "JM Online", "url": "https://jmonline.com.br/colunas/falandoserio/taxa-de-lixo-concessionaria-pede-reequilibrio-de-5-95-mas-reajuste-e-menor-1.695401"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": [
  {"tag": "Combustível", "titulo": "Etanol sobe e diesel cai na semana do Natal", "resumo": "Na pesquisa do Procon, o etanol foi de R$ 4,24 para R$ 4,28 e a gasolina comum, de R$ 6,13 para R$ 6,14. O diesel comum caiu para R$ 6,68.", "angulo": "A gasolina comum vai de R$ 5,67 a R$ 7,19, conforme o posto. Num tanque de 50 litros, a diferença chega a R$ 76, em cálculo do observatório.", "fonte": "JM Online", "url": "https://jmonline.com.br/cidade/etanol-e-gasolina-comum-registram-alta-e-diesel-fica-mais-barato-em-uberaba-1.696618", "data": "2026-12-23"}
 ]
};
