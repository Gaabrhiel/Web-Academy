
"use client";

import { useState } from "react";
import CartSummary from "../components/CartSummary/CartSummary";
import CartList from "../components/CartList/CartList";
import { mockCartItems } from "../mocks/cartItems";
import type { CartItem } from "../types/cart";

export default function Cart() {
  const [cartItems, setCartItems] =
    useState<CartItem[]>(mockCartItems);

  const removeItemFromCart = (id: string): void => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  const totalQuantity: number = cartItems.reduce(
    (total, item) => total + item.quantidade,
    0
  );

  const totalPrice: number = cartItems.reduce(
    (total, item) =>
      total + item.produto.preco * item.quantidade,
    0
  );

  return (
    <main>
      <div className='container p-5'>
        <CartList
          cartItems={cartItems}
          onRemoveItem={removeItemFromCart}
        />

        <CartSummary
          quantity={totalQuantity}
          totalPrice={totalPrice}
        />
      </div>
    </main>
  );
}
