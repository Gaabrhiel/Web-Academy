
import CartItem from "../CartItem/CartItem";
import type { CartItem as CartItemType } from "../../types/cart";

type CartListProps = {
  cartItems: CartItemType[];
  onRemoveItem: (id: string) => void;
};

export default function CartList({
  cartItems,
  onRemoveItem,
}: CartListProps) {
  return (
    <div className='card mb-4 border-0 shadow-sm rounded-4'>
      <div className='row card-body'>
        <h5 className='card-title mb-4 fw-semibold'>
          Produtos selecionados
        </h5>

        <div className='table-responsive'>
          <table className='table'>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Valor Unitário</th>
                <th>Quantidade</th>
                <th>Valor Total</th>
                <th>Opções</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((cartItem: CartItemType) => (
                <CartItem
                  key={cartItem.id}
                  cartItem={cartItem}
                  onRemoveItem={onRemoveItem}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
