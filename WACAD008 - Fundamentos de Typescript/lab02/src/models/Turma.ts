import { Aluno } from "./Aluno";

export class Turma {
  constructor(
    public id: number,
    public nome: string,
    public alunos: Aluno[] = []
  ) {}

  adicionarAluno(aluno: Aluno) {
    this.alunos.push(aluno);
  }

  editarAluno(id: number, dados: Partial<Aluno>) {
    const aluno = this.alunos.find(a => a.id === id);

    if (aluno) {
      Object.assign(aluno, dados);
    }
  }

  removerAluno(id: number) {
    this.alunos = this.alunos.filter(a => a.id !== id);
  }

  getNumAlunos(): number {
    return this.alunos.length;
  }

  getMediaIdades(): number {
    if (!this.alunos.length) return 0;

    return (
      this.alunos.reduce((soma, aluno) => soma + aluno.idade, 0) /
      this.alunos.length
    );
  }

  getMediaAlturas(): number {
    if (!this.alunos.length) return 0;

    return (
      this.alunos.reduce((soma, aluno) => soma + aluno.altura, 0) /
      this.alunos.length
    );
  }

  getMediaPesos(): number {
    if (!this.alunos.length) return 0;

    return (
      this.alunos.reduce((soma, aluno) => soma + aluno.peso, 0) /
      this.alunos.length
    );
  }
}