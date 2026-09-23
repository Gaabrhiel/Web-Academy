class Bicicleta implements Produto {
  constructor(
    private id: number,
    private modelo: string,
    private tamanhoAro: number,
    private fabricante: string,
    private valor: number
  ) {}

  getId(): number {
    return this.id;
  }

  getTipo(): string {
    return "Bicicleta";
  }

  getModelo(): string {
    return this.modelo;
  }

  getFabricante(): string {
    return this.fabricante;
  }

  getValor(): number {
    return this.valor;
  }

  getTamanhoAro(): number {
    return this.tamanhoAro;
  }

  getDescricao(): string {
    return "Tamanho do aro: " + this.tamanhoAro;
  }
}