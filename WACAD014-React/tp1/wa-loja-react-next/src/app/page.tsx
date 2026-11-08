
"use client";

import { useState } from "react";
import CartSummary from "./components/CartSummary/CartSummary";
import ProductList from "./components/ProductList/ProductList";
import { mockProducts } from "./mocks/products";
import type { Product } from "./types/products";

export default function Products() {
  const [quantity, setQuantity] = useState<number>(3);
  const [totalPrice, setTotalPrice] = useState<number>(1350);

  const addToCart = (product: Product): void => {
    setQuantity((previousQuantity) => previousQuantity + 1);
    setTotalPrice((previousPrice) => previousPrice + product.preco);
  };

  return (
    <main>
      <div className='container p-5'>
        <CartSummary
          quantity={quantity}
          totalPrice={totalPrice}
        />

        <h5 className='mb-3'>Produtos disponíveis:</h5>

        <ProductList
          products={mockProducts}
          onAddToCart={addToCart}
        />
      </div>
    </main>
  );
}
