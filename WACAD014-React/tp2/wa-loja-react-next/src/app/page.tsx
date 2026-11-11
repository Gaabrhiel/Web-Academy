
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import CartSummary from "./components/CartSummary/CartSummary";
import ProductList from "./components/ProductList/ProductList";
import { productsApi } from "./services/api";
import type { Product } from "./types/products";

export default function Products() {
  const [quantity, setQuantity] = useState<number>(3);
  const [totalPrice, setTotalPrice] = useState<number>(1350);

  const {
    data: products,
    isLoading,
    isError,
  } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await productsApi.get<Product[]>("/produto");

      return response.data.map((product) => ({
        ...product,
        preco: Number(product.preco),
      }));
    },
  });

  const addToCart = (product: Product): void => {
    setQuantity((previousQuantity) => previousQuantity + 1);
    setTotalPrice((previousPrice) => previousPrice + product.preco);
  };

  return (
    <main>
      <div className="container p-5">
        <CartSummary
          quantity={quantity}
          totalPrice={totalPrice}
        />

        <h5 className="mb-3">Produtos disponíveis:</h5>

        {isLoading && (
          <div className="alert alert-info">
            Carregando produtos...
          </div>
        )}

        {isError && (
          <div className="alert alert-danger">
            Erro ao carregar os produtos. Tente novamente.
          </div>
        )}

        {products && (
          <ProductList
            products={products}
            onAddToCart={addToCart}
          />
        )}
      </div>
    </main>
  );
}
