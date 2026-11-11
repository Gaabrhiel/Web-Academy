
import type { Product } from "../types/products";

export const mockProducts: Product[] = [
  {
    id: "1",
    nome: "Notebook Pro",
    preco: 5499,
    fotos: [{ titulo: "Notebook Pro", src: "/notebook.png" }],
  },
  {
    id: "2",
    nome: "Smartphone Premium",
    preco: 4399,
    fotos: [{ titulo: "Smartphone Premium", src: "/smartphone.png" }],
  },
  {
    id: "3",
    nome: "Smartwatch Sport",
    preco: 1899,
    fotos: [{ titulo: "Smartwatch Sport", src: "/smartwatch.png" }],
  },
  {
    id: "4",
    nome: "Fone Bluetooth ANC",
    preco: 999,
    fotos: [{ titulo: "Fone Bluetooth ANC", src: "/fone.png" }],
  },
];
