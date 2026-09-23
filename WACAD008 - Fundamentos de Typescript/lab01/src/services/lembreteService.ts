import { Lembrete } from "../types/Lembrete.js";

const lembretes: Lembrete[] = [];
let contador = 1;

export function criarLembrete(
    titulo: string,
    dataLimite?: Date,
    descricao?: string
): void {

    lembretes.push([
        contador++,
        titulo,
        new Date(),
        dataLimite,
        descricao
    ]);
}

export function listarLembretes(): Lembrete[] {
    return lembretes;
}

export function apagarLembrete(id: number): void {

    const indice = lembretes.findIndex(
        l => l[0] === id
    );

    if (indice !== -1) {
        lembretes.splice(indice, 1);
    }
}

export function editarLembrete(
    id: number,
    titulo: string,
    dataLimite?: Date,
    descricao?: string
): void {

    const indice = lembretes.findIndex(
        l => l[0] === id
    );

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