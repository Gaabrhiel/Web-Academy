class TV implements Produto {
  constructor(
    private id: number,
    private modelo: string,
    private resolucao: string,
    private tamanhoPolegadas: number,
    private fabricante: string,
    private valor: number
  ) {}

  getId(): number {
    return this.id;
  }

  getTipo(): string {
    return "TV";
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

  getResolucao(): string {
    return this.resolucao;
  }

  getTamanhoPolegadas(): number {
    return this.tamanhoPolegadas;
  }

  getDescricao(): string {
    return "Resolução: " + this.resolucao + " | Tamanho: " + this.tamanhoPolegadas + " polegadas";
  }
}