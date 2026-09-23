"use strict";
class TV {
    constructor(id, modelo, resolucao, tamanhoPolegadas, fabricante, valor) {
        this.id = id;
        this.modelo = modelo;
        this.resolucao = resolucao;
        this.tamanhoPolegadas = tamanhoPolegadas;
        this.fabricante = fabricante;
        this.valor = valor;
    }
    getId() {
        return this.id;
    }
    getTipo() {
        return "TV";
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
    getResolucao() {
        return this.resolucao;
    }
    getTamanhoPolegadas() {
        return this.tamanhoPolegadas;
    }
    getDescricao() {
        return "Resolução: " + this.resolucao + " | Tamanho: " + this.tamanhoPolegadas + " polegadas";
    }
}
