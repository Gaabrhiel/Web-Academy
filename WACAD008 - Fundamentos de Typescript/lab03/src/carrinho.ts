class Carrinho<T extends Produto> {
  private produtos: T[] = [];

  adicionarProduto(produto: T): void {
    this.produtos.push(produto);
  }

  atualizarProduto(produtoAtualizado: T): void {
    this.produtos = this.produtos.map(
      (produto: T): T => {
        if (produto.getId() === produtoAtualizado.getId()) {
          return produtoAtualizado;
        }

        return produto;
      }
    );
  }

  buscarProdutoPorId(id: number): T | undefined {
    const produtoEncontrado: T | undefined = this.produtos.find(
      (produto: T): boolean => produto.getId() === id
    );

    return produtoEncontrado;
  }

  apagarProduto(id: number): void {
    this.produtos = this.produtos.filter(
      (produto: T): boolean => produto.getId() !== id
    );
  }

  limpar(): void {
    this.produtos = [];
  }

  getProdutos(): T[] {
    return this.produtos;
  }

  getQuantidadeProdutos(): number {
    return this.produtos.length;
  }

  getValorTotal(): number {
    let total: number = 0;

    this.produtos.forEach((produto: T): void => {
      total = total + produto.getValor();
    });

    return total;
  }

  getMaiorValor(): number {
    if (this.produtos.length === 0) {
      return 0;
    }

    let maiorValor: number = this.produtos[0].getValor();

    this.produtos.forEach((produto: T): void => {
      if (produto.getValor() > maiorValor) {
        maiorValor = produto.getValor();
      }
    });

    return maiorValor;
  }

  getMediaValores(): number {
    if (this.produtos.length === 0) {
      return 0;
    }

    return this.getValorTotal() / this.produtos.length;
  }
}

let proximoIdProduto: number = 1;
const carrinho: Carrinho<Produto> = new Carrinho<Produto>();

function gerarProximoId(): number {
  const idAtual: number = proximoIdProduto;
  proximoIdProduto = proximoIdProduto + 1;

  return idAtual;
}