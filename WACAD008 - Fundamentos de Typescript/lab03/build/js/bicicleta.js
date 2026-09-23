"use strict";
class Bicicleta {
    constructor(id, modelo, tamanhoAro, fabricante, valor) {
        this.id = id;
        this.modelo = modelo;
        this.tamanhoAro = tamanhoAro;
        this.fabricante = fabricante;
        this.valor = valor;
    }
    getId() {
        return this.id;
    }
    getTipo() {
        return "Bicicleta";
    }
    getModelo() {
        return this.modelo;
    }
    getFabricante() {
        return this.fabricante;
    }
    getValor() {
        return this.valor;
    }
    getTamanhoAro() {
        return this.tamanhoAro;
    }
    getDescricao() {
        return "Tamanho do aro: " + this.tamanhoAro;
    }
}
