class Celular implements Produto {
  constructor(
    private id: number,
    private modelo: string,
    private memoria: string,
    private fabricante: string,
    private valor: number
  ) {}

  getId(): number {
    return this.id;
  }

  getTipo(): string {
    return "Celular";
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

  getMemoria(): string {
    return this.memoria;
  }

  getDescricao(): string {
    return "Memória: " + this.memoria;
  }
}