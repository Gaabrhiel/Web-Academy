
export type ProductPhoto = {
  titulo: string;
  src: string;
};

export type Product = {
  id: string;
  nome: string;
  preco: number;
  fotos: ProductPhoto[];
};
