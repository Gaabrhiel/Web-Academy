"use strict";
class Celular {
    constructor(id, modelo, memoria, fabricante, valor) {
        this.id = id;
        this.modelo = modelo;
        this.memoria = memoria;
        this.fabricante = fabricante;
        this.valor = valor;
    }
    getId() {
        return this.id;
    }
    getTipo() {
        return "Celular";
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
    getMemoria() {
        return this.memoria;
    }
    getDescricao() {
        return "Memória: " + this.memoria;
    }
}
