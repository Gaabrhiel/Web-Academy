function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function atualizarEstatisticas(): void {
  const totalProdutos: HTMLElement = document.getElementById("stat-total-produtos") as HTMLElement;
  const valorTotal: HTMLElement = document.getElementById("stat-valor-total") as HTMLElement;
  const maiorValor: HTMLElement = document.getElementById("stat-maior-valor") as HTMLElement;
  const media: HTMLElement = document.getElementById("stat-media") as HTMLElement;

  totalProdutos.textContent = String(carrinho.getQuantidadeProdutos());
  valorTotal.textContent = formatarMoeda(carrinho.getValorTotal());
  maiorValor.textContent = formatarMoeda(carrinho.getMaiorValor());
  media.textContent = formatarMoeda(carrinho.getMediaValores());
}

function mostrarProdutos(): void {
  const lista: HTMLElement = document.getElementById("lista-produtos") as HTMLElement;
  const produtos: Produto[] = carrinho.getProdutos();

  atualizarEstatisticas();

  if (produtos.length === 0) {
    lista.innerHTML = `
      <div class="text-center py-4 text-muted">
        <div style="font-size:3rem">🛒</div>
        <p class="mt-2 fw-semibold mb-0">Carrinho vazio.</p>
        <small>Adicione um produto usando o formulário.</small>
      </div>
    `;
    return;
  }

  lista.innerHTML = "";

  produtos.forEach((produto: Produto): void => {
    lista.innerHTML += `
      <div class="produto-carrinho">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <div>
            <div class="d-flex align-items-center gap-2 mb-1">
              <strong>${produto.getModelo()}</strong>
              <span class="badge bg-primary">${produto.getTipo()}</span>
            </div>

            <div class="small text-muted">
              Fabricante: ${produto.getFabricante()}
            </div>

            <div class="small">
              ${produto.getDescricao()}
            </div>
          </div>

          <button class="btn btn-sm btn-outline-danger" onclick="removerProduto(${produto.getId()})">
            <i class="bi bi-trash3"></i>
          </button>
        </div>

        <div class="text-end fw-bold text-success mt-2">
          ${formatarMoeda(produto.getValor())}
        </div>
      </div>
    `;
  });
}