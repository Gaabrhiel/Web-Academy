
import type { CartItem } from "../types/cart";

export const mockCartItems: CartItem[] = [
  {
    id: "cart-1",
    produto: {
      id: "5",
      nome: "Monitor UltraWide 34",
      preco: 2200,
      fotos: [
        {
          titulo: "Monitor UltraWide 34",
          src: "/placeholder.png",
        },
      ],
    },
    quantidade: 1,
  },
  {
    id: "cart-2",
    produto: {
      id: "6",
      nome: "Teclado Mecânico RGB",
      preco: 450,
      fotos: [
        {
          titulo: "Teclado Mecânico RGB",
          src: "/placeholder.png",
        },
      ],
    },
    quantidade: 2,
  },
  {
    id: "cart-3",
    produto: {
      id: "7",
      nome: "Mouse Gamer Sem Fio",
      preco: 350,
      fotos: [
        {
          titulo: "Mouse Gamer Sem Fio",
          src: "/placeholder.png",
        },
      ],
    },
    quantidade: 2,
  },
];
