import { Aluno } from "./models/Aluno";
import { Turma } from "./models/Turma";

const turma = new Turma(
  1,
  "Educação Física 2026"
);

const nomeInput = document.getElementById("nome") as HTMLInputElement | null;
const idadeInput = document.getElementById("idade") as HTMLInputElement | null;
const alturaInput = document.getElementById("altura") as HTMLInputElement | null;
const pesoInput = document.getElementById("peso") as HTMLInputElement | null;

const btn = document.getElementById("btnAdicionar") as HTMLButtonElement | null;

const tabela = document.getElementById("tabelaAlunos") as HTMLElement | null;
const numAlunos = document.getElementById("numAlunos") as HTMLElement | null;
const mediaIdade = document.getElementById("mediaIdade") as HTMLElement | null;
const mediaAltura = document.getElementById("mediaAltura") as HTMLElement | null;
const mediaPeso = document.getElementById("mediaPeso") as HTMLElement | null;

if (
  !nomeInput ||
  !idadeInput ||
  !alturaInput ||
  !pesoInput ||
  !btn ||
  !tabela ||
  !numAlunos ||
  !mediaIdade ||
  !mediaAltura ||
  !mediaPeso
) {
  throw new Error(
    "❌ DOM não carregou corretamente. Verifique os IDs do HTML."
  );
}

let idAtual = 1;

btn.addEventListener("click", () => {
  const nome = nomeInput.value.trim();
  const idade = Number(idadeInput.value);
  const altura = Number(alturaInput.value);
  const peso = Number(pesoInput.value);

  if (
    !nome ||
    !Number.isFinite(idade) ||
    !Number.isFinite(altura) ||
    !Number.isFinite(peso)
  ) {
    alert("Preencha corretamente todos os campos!");
    return;
  }

  const aluno = new Aluno(
    idAtual++,
    nome,
    idade,
    altura,
    peso
  );

  turma.adicionarAluno(aluno);

  limpar();
  render();
});

function limpar(): void {
  nomeInput!.value = "";
  idadeInput!.value = "";
  alturaInput!.value = "";
  pesoInput!.value = "";
}

function render(): void {
  tabela!.innerHTML = "";

  turma.alunos.forEach((aluno) => {
    tabela!.innerHTML += `
      <tr>
        <td>${aluno.id}</td>
        <td>${aluno.nomeCompleto}</td>
        <td>${aluno.idade}</td>
        <td>${aluno.altura}</td>
        <td>${aluno.peso}</td>
        <td>
          <button class="btn-editar" onclick="window.editar(${aluno.id})">
            ✏️ Editar
          </button>

          <button class="btn-remover" onclick="window.remover(${aluno.id})">
            🗑️ Excluir
          </button>
        </td>
      </tr>
    `;
  });

  numAlunos!.textContent = String(turma.getNumAlunos());
  mediaIdade!.textContent = turma.getMediaIdades().toFixed(2);
  mediaAltura!.textContent = turma.getMediaAlturas().toFixed(2);
  mediaPeso!.textContent = turma.getMediaPesos().toFixed(2);
}

// =====================
// REMOVER ALUNO
// =====================

(window as any).remover = (id: number): void => {
  turma.removerAluno(id);
  render();
};

// =====================
// EDITAR ALUNO
// =====================

(window as any).editar = (id: number): void => {
  const aluno = turma.alunos.find((a) => a.id === id);

  if (!aluno) {
    return;
  }

  const nome = prompt(
    "Nome completo:",
    aluno.nomeCompleto
  );

  const idade = prompt(
    "Idade:",
    String(aluno.idade)
  );

  const altura = prompt(
    "Altura:",
    String(aluno.altura)
  );

  const peso = prompt(
    "Peso:",
    String(aluno.peso)
  );

  if (nome === null || idade === null || altura === null || peso === null) {
    return;
  }

  const novaIdade = Number(idade);
  const novaAltura = Number(altura);
  const novoPeso = Number(peso);

  if (
    !nome.trim() ||
    !Number.isFinite(novaIdade) ||
    !Number.isFinite(novaAltura) ||
    !Number.isFinite(novoPeso)
  ) {
    alert("Dados inválidos. A alteração não foi realizada.");
    return;
  }

  turma.editarAluno(id, {
    nomeCompleto: nome.trim(),
    idade: novaIdade,
    altura: novaAltura,
    peso: novoPeso,
  });

  render();
};
render();

