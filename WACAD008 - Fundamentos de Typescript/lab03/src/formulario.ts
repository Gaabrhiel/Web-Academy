function atualizarCamposProduto(): void {
  const campoTipo: HTMLSelectElement = document.getElementById("campo-tipo") as HTMLSelectElement;

  const grupoResolucao: HTMLElement = document.getElementById("grupo-resolucao") as HTMLElement;
  const grupoPolegadas: HTMLElement = document.getElementById("grupo-polegadas") as HTMLElement;
  const grupoMemoria: HTMLElement = document.getElementById("grupo-memoria") as HTMLElement;
  const grupoAro: HTMLElement = document.getElementById("grupo-aro") as HTMLElement;

  grupoResolucao.classList.add("d-none");
  grupoPolegadas.classList.add("d-none");
  grupoMemoria.classList.add("d-none");
  grupoAro.classList.add("d-none");

  if (campoTipo.value === "tv") {
    grupoResolucao.classList.remove("d-none");
    grupoPolegadas.classList.remove("d-none");
  }

  if (campoTipo.value === "celular") {
    grupoMemoria.classList.remove("d-none");
  }

  if (campoTipo.value === "bicicleta") {
    grupoAro.classList.remove("d-none");
  }
}

function salvarProduto(): void {
  const campoId: HTMLInputElement = document.getElementById("campo-id") as HTMLInputElement;
  const campoTipo: HTMLSelectElement = document.getElementById("campo-tipo") as HTMLSelectElement;
  const campoModelo: HTMLInputElement = document.getElementById("campo-modelo") as HTMLInputElement;
  const campoFabricante: HTMLInputElement = document.getElementById("campo-fabricante") as HTMLInputElement;
  const campoValor: HTMLInputElement = document.getElementById("campo-valor") as HTMLInputElement;

  const campoResolucao: HTMLInputElement = document.getElementById("campo-resolucao") as HTMLInputElement;
  const campoPolegadas: HTMLInputElement = document.getElementById("campo-polegadas") as HTMLInputElement;
  const campoMemoria: HTMLInputElement = document.getElementById("campo-memoria") as HTMLInputElement;
  const campoAro: HTMLInputElement = document.getElementById("campo-aro") as HTMLInputElement;

  const tipo: string = campoTipo.value;
  const modelo: string = campoModelo.value.trim();
  const fabricante: string = campoFabricante.value.trim();
  const valor: number = Number(campoValor.value);

  if (modelo === "") {
    alert("Informe o modelo do produto.");
    return;
  }

  if (fabricante === "") {
    alert("Informe o fabricante do produto.");
    return;
  }

  if (valor <= 0 || isNaN(valor)) {
    alert("Informe um valor válido.");
    return;
  }

  let idProduto: number;

  if (campoId.value === "") {
    idProduto = gerarProximoId();
  } else {
    idProduto = Number(campoId.value);
  }

  let produtoCriado: Produto;

  if (tipo === "tv") {
    const resolucao: string = campoResolucao.value.trim();
    const polegadas: number = Number(campoPolegadas.value);

    if (resolucao === "") {
      alert("Informe a resolução da TV.");
      return;
    }

    if (polegadas <= 0 || isNaN(polegadas)) {
      alert("Informe o tamanho em polegadas.");
      return;
    }

    produtoCriado = new TV(
      idProduto,
      modelo,
      resolucao,
      polegadas,
      fabricante,
      valor
    );
  } else if (tipo === "celular") {
    const memoria: string = campoMemoria.value.trim();

    if (memoria === "") {
      alert("Informe a memória do celular.");
      return;
    }

    produtoCriado = new Celular(
      idProduto,
      modelo,
      memoria,
      fabricante,
      valor
    );
  } else {
    const aro: number = Number(campoAro.value);

    if (aro <= 0 || isNaN(aro)) {
      alert("Informe o tamanho do aro.");
      return;
    }

    produtoCriado = new Bicicleta(
      idProduto,
      modelo,
      aro,
      fabricante,
      valor
    );
  }

  if (campoId.value === "") {
    carrinho.adicionarProduto(produtoCriado);
  } else {
    carrinho.atualizarProduto(produtoCriado);
  }

  limparFormulario();
  mostrarProdutos();
}

function abrirEdicao(id: number): void {
  const produto: Produto | undefined = carrinho.buscarProdutoPorId(id);

  if (produto === undefined) {
    return;
  }

  const campoId: HTMLInputElement = document.getElementById("campo-id") as HTMLInputElement;
  const campoTipo: HTMLSelectElement = document.getElementById("campo-tipo") as HTMLSelectElement;
  const campoModelo: HTMLInputElement = document.getElementById("campo-modelo") as HTMLInputElement;
  const campoFabricante: HTMLInputElement = document.getElementById("campo-fabricante") as HTMLInputElement;
  const campoValor: HTMLInputElement = document.getElementById("campo-valor") as HTMLInputElement;

  const campoResolucao: HTMLInputElement = document.getElementById("campo-resolucao") as HTMLInputElement;
  const campoPolegadas: HTMLInputElement = document.getElementById("campo-polegadas") as HTMLInputElement;
  const campoMemoria: HTMLInputElement = document.getElementById("campo-memoria") as HTMLInputElement;
  const campoAro: HTMLInputElement = document.getElementById("campo-aro") as HTMLInputElement;

  const tituloFormulario: HTMLElement = document.getElementById("titulo-formulario") as HTMLElement;
  const botaoSalvar: HTMLButtonElement = document.getElementById("botao-salvar") as HTMLButtonElement;

  campoId.value = String(produto.getId());
  campoModelo.value = produto.getModelo();
  campoFabricante.value = produto.getFabricante();
  campoValor.value = String(produto.getValor());

  campoResolucao.value = "";
  campoPolegadas.value = "";
  campoMemoria.value = "";
  campoAro.value = "";

  if (produto instanceof TV) {
    campoTipo.value = "tv";
    atualizarCamposProduto();

    campoResolucao.value = produto.getResolucao();
    campoPolegadas.value = String(produto.getTamanhoPolegadas());
  }

  if (produto instanceof Celular) {
    campoTipo.value = "celular";
    atualizarCamposProduto();

    campoMemoria.value = produto.getMemoria();
  }

  if (produto instanceof Bicicleta) {
    campoTipo.value = "bicicleta";
    atualizarCamposProduto();

    campoAro.value = String(produto.getTamanhoAro());
  }

  tituloFormulario.innerHTML = `
    <i class="bi bi-pencil-square me-1"></i>
    Editar produto
  `;

  botaoSalvar.innerHTML = `
    <i class="bi bi-check2 me-1"></i>
    Atualizar produto
  `;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function removerProduto(id: number): void {
  const confirmar: boolean = confirm("Deseja apagar este produto do carrinho?");

  if (confirmar === true) {
    carrinho.apagarProduto(id);
    limparFormulario();
    mostrarProdutos();
  }
}

function limparCarrinho(): void {
  if (carrinho.getQuantidadeProdutos() === 0) {
    return;
  }

  const confirmar: boolean = confirm("Deseja apagar todos os produtos do carrinho?");

  if (confirmar === true) {
    carrinho.limpar();
    limparFormulario();
    mostrarProdutos();
  }
}

function limparFormulario(): void {
  const campoId: HTMLInputElement = document.getElementById("campo-id") as HTMLInputElement;
  const campoTipo: HTMLSelectElement = document.getElementById("campo-tipo") as HTMLSelectElement;
  const campoModelo: HTMLInputElement = document.getElementById("campo-modelo") as HTMLInputElement;
  const campoFabricante: HTMLInputElement = document.getElementById("campo-fabricante") as HTMLInputElement;
  const campoValor: HTMLInputElement = document.getElementById("campo-valor") as HTMLInputElement;

  const campoResolucao: HTMLInputElement = document.getElementById("campo-resolucao") as HTMLInputElement;
  const campoPolegadas: HTMLInputElement = document.getElementById("campo-polegadas") as HTMLInputElement;
  const campoMemoria: HTMLInputElement = document.getElementById("campo-memoria") as HTMLInputElement;
  const campoAro: HTMLInputElement = document.getElementById("campo-aro") as HTMLInputElement;

  const tituloFormulario: HTMLElement = document.getElementById("titulo-formulario") as HTMLElement;
  const botaoSalvar: HTMLButtonElement = document.getElementById("botao-salvar") as HTMLButtonElement;

  campoId.value = "";
  campoTipo.value = "tv";
  campoModelo.value = "";
  campoFabricante.value = "";
  campoValor.value = "";

  campoResolucao.value = "";
  campoPolegadas.value = "";
  campoMemoria.value = "";
  campoAro.value = "";

  tituloFormulario.innerHTML = `
    <i class="bi bi-box-seam me-1"></i>
    Dados do produto
  `;

  botaoSalvar.innerHTML = `
    <i class="bi bi-cart-plus me-1"></i>
    Adicionar ao carrinho
  `;

  atualizarCamposProduto();
}