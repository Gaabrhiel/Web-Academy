
import type { Product } from "./products";

export type CartItem = {
  id: string;
  produto: Product;
  quantidade: number;
};
