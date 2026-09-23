"use strict";
class Carrinho {
    constructor() {
        this.produtos = [];
    }
    adicionarProduto(produto) {
        this.produtos.push(produto);
    }
    atualizarProduto(produtoAtualizado) {
        this.produtos = this.produtos.map((produto) => {
            if (produto.getId() === produtoAtualizado.getId()) {
                return produtoAtualizado;
            }
            return produto;
        });
    }
    buscarProdutoPorId(id) {
        const produtoEncontrado = this.produtos.find((produto) => produto.getId() === id);
        return produtoEncontrado;
    }
    apagarProduto(id) {
        this.produtos = this.produtos.filter((produto) => produto.getId() !== id);
    }
    limpar() {
        this.produtos = [];
    }
    getProdutos() {
        return this.produtos;
    }
    getQuantidadeProdutos() {
        return this.produtos.length;
    }
    getValorTotal() {
        let total = 0;
        this.produtos.forEach((produto) => {
            total = total + produto.getValor();
        });
        return total;
    }
    getMaiorValor() {
        if (this.produtos.length === 0) {
            return 0;
        }
        let maiorValor = this.produtos[0].getValor();
        this.produtos.forEach((produto) => {
            if (produto.getValor() > maiorValor) {
                maiorValor = produto.getValor();
            }
        });
        return maiorValor;
    }
    getMediaValores() {
        if (this.produtos.length === 0) {
            return 0;
        }
        return this.getValorTotal() / this.produtos.length;
    }
}
let proximoIdProduto = 1;
const carrinho = new Carrinho();
function gerarProximoId() {
    const idAtual = proximoIdProduto;
    proximoIdProduto = proximoIdProduto + 1;
    return idAtual;
}
