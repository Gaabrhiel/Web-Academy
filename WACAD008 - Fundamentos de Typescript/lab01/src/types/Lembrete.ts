export type Lembrete = [
    id: number,
    titulo: string,
    dataInsercao: Date,
    dataLimite?: Date,
    descricao?: string
];