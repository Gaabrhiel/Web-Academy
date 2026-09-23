"use strict";
function atualizarCamposProduto() {
    const campoTipo = document.getElementById("campo-tipo");
    const grupoResolucao = document.getElementById("grupo-resolucao");
    const grupoPolegadas = document.getElementById("grupo-polegadas");
    const grupoMemoria = document.getElementById("grupo-memoria");
    const grupoAro = document.getElementById("grupo-aro");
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
function salvarProduto() {
    const campoId = document.getElementById("campo-id");
    const campoTipo = document.getElementById("campo-tipo");
    const campoModelo = document.getElementById("campo-modelo");
    const campoFabricante = document.getElementById("campo-fabricante");
    const campoValor = document.getElementById("campo-valor");
    const campoResolucao = document.getElementById("campo-resolucao");
    const campoPolegadas = document.getElementById("campo-polegadas");
    const campoMemoria = document.getElementById("campo-memoria");
    const campoAro = document.getElementById("campo-aro");
    const tipo = campoTipo.value;
    const modelo = campoModelo.value.trim();
    const fabricante = campoFabricante.value.trim();
    const valor = Number(campoValor.value);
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
    let idProduto;
    if (campoId.value === "") {
        idProduto = gerarProximoId();
    }
    else {
        idProduto = Number(campoId.value);
    }
    let produtoCriado;
    if (tipo === "tv") {
        const resolucao = campoResolucao.value.trim();
        const polegadas = Number(campoPolegadas.value);
        if (resolucao === "") {
            alert("Informe a resolução da TV.");
            return;
        }
        if (polegadas <= 0 || isNaN(polegadas)) {
            alert("Informe o tamanho em polegadas.");
            return;
        }
        produtoCriado = new TV(idProduto, modelo, resolucao, polegadas, fabricante, valor);
    }
    else if (tipo === "celular") {
        const memoria = campoMemoria.value.trim();
        if (memoria === "") {
            alert("Informe a memória do celular.");
            return;
        }
        produtoCriado = new Celular(idProduto, modelo, memoria, fabricante, valor);
    }
    else {
        const aro = Number(campoAro.value);
        if (aro <= 0 || isNaN(aro)) {
            alert("Informe o tamanho do aro.");
            return;
        }
        produtoCriado = new Bicicleta(idProduto, modelo, aro, fabricante, valor);
    }
    if (campoId.value === "") {
        carrinho.adicionarProduto(produtoCriado);
    }
    else {
        carrinho.atualizarProduto(produtoCriado);
    }
    limparFormulario();
    mostrarProdutos();
}
function abrirEdicao(id) {
    const produto = carrinho.buscarProdutoPorId(id);
    if (produto === undefined) {
        return;
    }
    const campoId = document.getElementById("campo-id");
    const campoTipo = document.getElementById("campo-tipo");
    const campoModelo = document.getElementById("campo-modelo");
    const campoFabricante = document.getElementById("campo-fabricante");
    const campoValor = document.getElementById("campo-valor");
    const campoResolucao = document.getElementById("campo-resolucao");
    const campoPolegadas = document.getElementById("campo-polegadas");
    const campoMemoria = document.getElementById("campo-memoria");
    const campoAro = document.getElementById("campo-aro");
    const tituloFormulario = document.getElementById("titulo-formulario");
    const botaoSalvar = document.getElementById("botao-salvar");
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
function removerProduto(id) {
    const confirmar = confirm("Deseja apagar este produto do carrinho?");
    if (confirmar === true) {
        carrinho.apagarProduto(id);
        limparFormulario();
        mostrarProdutos();
    }
}
function limparCarrinho() {
    if (carrinho.getQuantidadeProdutos() === 0) {
        return;
    }
    const confirmar = confirm("Deseja apagar todos os produtos do carrinho?");
    if (confirmar === true) {
        carrinho.limpar();
        limparFormulario();
        mostrarProdutos();
    }
}
function limparFormulario() {
    const campoId = document.getElementById("campo-id");
    const campoTipo = document.getElementById("campo-tipo");
    const campoModelo = document.getElementById("campo-modelo");
    const campoFabricante = document.getElementById("campo-fabricante");
    const campoValor = document.getElementById("campo-valor");
    const campoResolucao = document.getElementById("campo-resolucao");
    const campoPolegadas = document.getElementById("campo-polegadas");
    const campoMemoria = document.getElementById("campo-memoria");
    const campoAro = document.getElementById("campo-aro");
    const tituloFormulario = document.getElementById("titulo-formulario");
    const botaoSalvar = document.getElementById("botao-salvar");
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
