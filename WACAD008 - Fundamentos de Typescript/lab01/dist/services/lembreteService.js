const lembretes = [];
let contador = 1;
export function criarLembrete(titulo, dataLimite, descricao) {
    lembretes.push([
        contador++,
        titulo,
        new Date(),
        dataLimite,
        descricao
    ]);
}
export function listarLembretes() {
    return lembretes;
}
export function apagarLembrete(id) {
    const indice = lembretes.findIndex(l => l[0] === id);
    if (indice !== -1) {
        lembretes.splice(indice, 1);
    }
}
export function editarLembrete(id, titulo, dataLimite, descricao) {
    const indice = lembretes.findIndex(l => l[0] === id);
    if (indice !== -1) {
        lembretes[indice] = [
            id,
            titulo,
            lembretes[indice][2],
            dataLimite,
            descricao
        ];
    }
}
