
import type { CartItem as CartItemType } from "../../types/cart";

type CartItemProps = {
  cartItem: CartItemType;
  onRemoveItem: (id: string) => void;
};

export default function CartItem({
  cartItem,
  onRemoveItem,
}: CartItemProps) {
  const getProductTotal = (
    price: number,
    quantity: number
  ): number => price * quantity;

  return (
    <tr>
      <td>{cartItem.produto.nome}</td>

      <td>
        R$ {cartItem.produto.preco.toFixed(2)}
      </td>

      <td>{cartItem.quantidade}</td>

      <td>
        R$ {getProductTotal(
          cartItem.produto.preco,
          cartItem.quantidade
        ).toFixed(2)}
      </td>

      <td>
        <button
          className='btn btn-danger btn-sm'
          type='button'
          onClick={() => onRemoveItem(cartItem.id)}
        >
          Remover
        </button>
      </td>
    </tr>
  );
}
