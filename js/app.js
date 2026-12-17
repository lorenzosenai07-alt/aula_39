const app = document.getElementById("app");
const FRETE_GRATIS = 120;
let carrinho = []; // lista de objetos: { id, qtd }

const moeda = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function buscarProduto(id) {
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) return produtos[i];
  }
  return null;
}

// ===== Carrinho =====
function renderCarrinho() {
  const menu = document.getElementById("carrinhoMenu");
  let totalItens = 0;
  let total = 0;
  let linhas = "";

  for (let i = 0; i < carrinho.length; i++) {
    const p = buscarProduto(carrinho[i].id);
    const subtotal = p.preco * carrinho[i].qtd;
    totalItens += carrinho[i].qtd;
    total += subtotal;
    linhas += `<div class="d-flex justify-content-between small mb-1"><span>${carrinho[i].qtd}x ${p.nome}</span><strong>${moeda(subtotal)}</strong></div>`;
  }

  document.getElementById("contador").textContent = totalItens;

  if (carrinho.length === 0) {
    menu.innerHTML = '<p class="mb-0 text-secondary">Seu carrinho está vazio.</p>';
    return;
  }

  const pct = Math.min(100, Math.round((total / FRETE_GRATIS) * 100));
  const falta = FRETE_GRATIS - total;
  const msg = falta > 0 ? `Faltam ${moeda(falta)} para o frete grátis` : "Você ganhou frete grátis! 🎉";

  menu.innerHTML = `
    ${linhas}
    <hr>
    <div class="d-flex justify-content-between mb-2"><span>Total</span><strong>${moeda(total)}</strong></div>
    <div class="progress mb-1" role="progressbar" aria-label="Progresso do frete grátis" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar bg-caramelo" style="width:${pct}%"></div>
    </div>
    <small class="text-secondary">${msg}</small>
    <button class="btn btn-outline-secondary btn-sm w-100 mt-3" id="limpar">Limpar carrinho</button>`;

  document.getElementById("limpar").addEventListener("click", () => {
    carrinho = [];
    renderCarrinho();
  });
}

function adicionar(id, qtd) {
  let achou = false;
  for (let i = 0; i < carrinho.length; i++) {
    if (carrinho[i].id === id) {
      carrinho[i].qtd += qtd;
      achou = true;
    }
  }
  if (!achou) carrinho.push({ id: id, qtd: qtd });
  renderCarrinho();
}

function mostrarToast(texto) {
  document.getElementById("toastTexto").textContent = texto;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("toast")).show();
}

function iniciarTooltips() {
  const itens = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  for (let i = 0; i < itens.length; i++) new bootstrap.Tooltip(itens[i]);
}

// ===== Componentes reutilizáveis =====
function cartaoProduto(p) {
  return `
    <div class="col">
      <div class="card h-100 shadow-sm">
        <a href="#produto-${p.id}" class="foto" style="background:${p.cor}" aria-label="Ver ${p.nome}">${p.emoji}</a>
        <div class="card-body d-flex flex-column">
          <span class="badge badge-torra align-self-start mb-2">Torra ${p.torra}</span>
          <h3 class="h5 card-title">${p.nome}</h3>
          <p class="card-text text-secondary small">${p.origem}</p>
          <p class="fs-5 fw-bold mt-auto mb-2">${moeda(p.preco)}</p>
          <a href="#produto-${p.id}" class="btn btn-caramelo">Ver detalhes</a>
        </div>
      </div>
    </div>`;
}

function gradeProdutos(lista) {
  let html = "";
  for (let i = 0; i < lista.length; i++) html += cartaoProduto(lista[i]);
  return `<div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">${html}</div>`;
}

// ===== Página 1: Inicial =====
function paginaInicial() {
  let itens = "", indicadores = "", faq = "";

  for (let i = 0; i < slides.length; i++) {
    const ativo = i === 0 ? "active" : "";
    indicadores += `<button type="button" data-bs-target="#banner" data-bs-slide-to="${i}" class="${ativo}" aria-label="Slide ${i + 1}"></button>`;
    itens += `
      <div class="carousel-item ${ativo}">
        <div class="slide slide-${i + 1}">
          <div>
            <h2>${slides[i].titulo}</h2>
            <p class="lead">${slides[i].texto}</p>
            <a href="${slides[i].link}" class="btn btn-caramelo">${slides[i].botao}</a>
          </div>
        </div>
      </div>`;
  }

  for (let i = 0; i < perguntas.length; i++) {
    faq += `
      <div class="accordion-item">
        <h3 class="accordion-header">
          <button class="accordion-button ${i === 0 ? "" : "collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#faq${i}" aria-expanded="${i === 0}" aria-controls="faq${i}">${perguntas[i].p}</button>
        </h3>
        <div id="faq${i}" class="accordion-collapse collapse ${i === 0 ? "show" : ""}" data-bs-parent="#faq">
          <div class="accordion-body">${perguntas[i].r}</div>
        </div>
      </div>`;
  }

  app.innerHTML = `
    <div class="container py-4">
      <div id="banner" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators">${indicadores}</div>
        <div class="carousel-inner">${itens}</div>
        <button class="carousel-control-prev" type="button" data-bs-target="#banner" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Anterior</span></button>
        <button class="carousel-control-next" type="button" data-bs-target="#banner" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Próximo</span></button>
      </div>

      <h2 class="mt-5 mb-3">Mais amados</h2>
      ${gradeProdutos(produtos.slice(0, 3))}

      <h2 class="mt-5 mb-3">Dúvidas frequentes</h2>
      <div class="accordion" id="faq">${faq}</div>
    </div>`;
}

// ===== Página 2: Listagem =====
function paginaProdutos(filtro) {
  filtro = filtro || "Todas";
  const torras = ["Todas", "Clara", "Média", "Escura"];
  const lista = [];

  for (let i = 0; i < produtos.length; i++) {
    if (filtro === "Todas" || produtos[i].torra === filtro) lista.push(produtos[i]);
  }

  let opcoes = "";
  for (let i = 0; i < torras.length; i++) {
    opcoes += `<li><button class="dropdown-item ${torras[i] === filtro ? "active" : ""}" data-torra="${torras[i]}">${torras[i]}</button></li>`;
  }

  app.innerHTML = `
    <div class="container py-4">
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 class="h2 mb-0">Nossos cafés</h1>
          <small class="text-secondary">${lista.length} produto(s) disponível(is)</small>
        </div>
        <div class="dropdown">
          <button class="btn btn-outline-dark dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Torra: ${filtro}</button>
          <ul class="dropdown-menu dropdown-menu-end">${opcoes}</ul>
        </div>
      </div>
      ${gradeProdutos(lista)}
    </div>`;

  const botoes = app.querySelectorAll("[data-torra]");
  for (let i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", () => paginaProdutos(botoes[i].dataset.torra));
  }
}

// ===== Página 3: Detalhes =====
function paginaDetalhe(id) {
  const p = buscarProduto(id);

  if (!p) {
    app.innerHTML = `<div class="container py-4"><div class="alert alert-warning">Produto não encontrado.</div><a href="#produtos" class="link-voltar">← Voltar aos produtos</a></div>`;
    return;
  }

  let qtd = 1;
  const ficha = [["Origem", p.origem], ["Altitude", p.altitude], ["Peso", p.peso], ["Notas sensoriais", p.notas]];
  let fichaHtml = "";
  for (let i = 0; i < ficha.length; i++) {
    fichaHtml += `<div class="col-6"><div class="bg-white rounded p-2 h-100"><small class="text-secondary d-block">${ficha[i][0]}</small>${ficha[i][1]}</div></div>`;
  }

  app.innerHTML = `
    <div class="container py-4">
      <a href="#produtos" class="link-voltar">← Voltar aos produtos</a>
      <div class="row g-4 mt-1">
        <div class="col-md-6"><div class="foto foto-grande" style="background:${p.cor}">${p.emoji}</div></div>
        <div class="col-md-6">
          <span class="badge badge-torra">Torra ${p.torra}</span>
          <h1 class="mt-2">${p.nome}</h1>
          <p class="display-6 fw-bold">${moeda(p.preco)}</p>
          <p>${p.descricao}</p>
          <div class="row g-2 mb-4">${fichaHtml}</div>
          <div class="d-flex flex-wrap align-items-center gap-3">
            <div class="btn-group" role="group" aria-label="Quantidade">
              <button type="button" class="btn btn-outline-dark" id="menos" aria-label="Diminuir">−</button>
              <span class="btn btn-outline-dark disabled" id="qtd">1</span>
              <button type="button" class="btn btn-outline-dark" id="mais" aria-label="Aumentar">+</button>
            </div>
            <button type="button" class="btn btn-caramelo btn-lg" id="comprar" data-bs-toggle="tooltip" data-bs-title="Adiciona ao carrinho">Adicionar ao carrinho</button>
          </div>
        </div>
      </div>
    </div>`;

  const spanQtd = document.getElementById("qtd");
  document.getElementById("menos").addEventListener("click", () => { if (qtd > 1) qtd--; spanQtd.textContent = qtd; });
  document.getElementById("mais").addEventListener("click", () => { if (qtd < 10) qtd++; spanQtd.textContent = qtd; });
  document.getElementById("comprar").addEventListener("click", () => {
    adicionar(p.id, qtd);
    mostrarToast(`${qtd}x ${p.nome} adicionado(s) ao carrinho!`);
  });
  iniciarTooltips();
}

// ===== Roteador (baseado no # do endereço) =====
function rotear() {
  const rota = location.hash.replace("#", "") || "inicio";
  document.getElementById("nav-inicio").classList.toggle("active", rota === "inicio");
  document.getElementById("nav-produtos").classList.toggle("active", rota === "produtos");
  window.scrollTo(0, 0);

  if (rota === "produtos") {
    paginaProdutos();
  } else if (rota.startsWith("produto-")) {
    paginaDetalhe(parseInt(rota.split("-")[1]));
  } else {
    paginaInicial();
  }
}

window.addEventListener("hashchange", rotear);
renderCarrinho();
rotear();
