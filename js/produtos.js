// Lista (array) de objetos com os produtos da loja
const produtos = [
  { id: 1, nome: "Bourbon Amarelo", origem: "Cerrado Mineiro, MG", torra: "Média", preco: 42.90, peso: "250 g", altitude: "1.100 m", notas: "Caramelo, chocolate ao leite e nozes", cor: "#e9c48a", emoji: "☕",
    descricao: "Café de corpo macio e doçura marcante, ideal para o dia a dia. Funciona muito bem em coador de papel e prensa francesa." },
  { id: 2, nome: "Catuaí Vermelho", origem: "Sul de Minas, MG", torra: "Média", preco: 38.50, peso: "250 g", altitude: "1.000 m", notas: "Frutas amarelas, mel e cacau", cor: "#f0b8a0", emoji: "🍒",
    descricao: "Equilibrado e levemente frutado, com acidez suave. Uma ótima porta de entrada para quem está começando nos cafés especiais." },
  { id: 3, nome: "Geisha da Mantiqueira", origem: "Serra da Mantiqueira, SP", torra: "Clara", preco: 129.00, peso: "200 g", altitude: "1.350 m", notas: "Jasmim, bergamota e pêssego", cor: "#cfe3c0", emoji: "🌸",
    descricao: "Lote premiado, com perfil floral e delicado. Recomendamos V60 ou Chemex para realçar todo o aroma." },
  { id: 4, nome: "Espresso da Casa", origem: "Blend de Minas e Espírito Santo", torra: "Escura", preco: 36.00, peso: "500 g", altitude: "900 m", notas: "Chocolate amargo, especiarias e creme denso", cor: "#a67c5b", emoji: "🔥",
    descricao: "Blend pensado para máquinas de espresso: encorpado, com crema abundante e final longo. Também vai bem com leite." },
  { id: 5, nome: "Arábica Natural", origem: "Matas de Rondônia, RO", torra: "Média", preco: 47.90, peso: "250 g", altitude: "300 m", notas: "Frutas vermelhas, açúcar mascavo e baunilha", cor: "#e5a3a3", emoji: "🍓",
    descricao: "Processo natural que traz doçura intensa e notas de frutas maduras. Surpreende em coados e também gelado." },
  { id: 6, nome: "Descafeinado Suave", origem: "Alta Mogiana, SP", torra: "Escura", preco: 44.00, peso: "250 g", altitude: "1.050 m", notas: "Chocolate, amêndoas e baixa acidez", cor: "#c9b6a3", emoji: "🌙",
    descricao: "Descafeinado pelo método da água, que preserva o sabor. Perfeito para tomar à noite." }
];

// Conteúdo da página inicial (também em arrays de objetos)
const slides = [
  { titulo: "Café especial, torrado para você", texto: "Grãos selecionados de produtores brasileiros, direto para a sua casa.", link: "#produtos", botao: "Ver produtos" },
  { titulo: "Torra sob encomenda", texto: "Torramos depois do seu pedido, para chegar no auge do sabor.", link: "#produto-1", botao: "Conhecer o Bourbon" },
  { titulo: "Edição limitada: Geisha", texto: "Um lote floral e delicado, em poucas unidades.", link: "#produto-3", botao: "Quero provar" }
];

const perguntas = [
  { p: "Quanto tempo leva a entrega?", r: "O café é torrado em até 2 dias úteis e a entrega leva de 3 a 7 dias úteis, dependendo da região." },
  { p: "Como escolher a torra?", r: "Torra clara tem mais acidez e notas florais. Média é equilibrada. Escura é mais encorpada e amarga." },
  { p: "O frete é grátis?", r: "Sim, em compras acima de R$ 120,00 para todo o Brasil." }
];
