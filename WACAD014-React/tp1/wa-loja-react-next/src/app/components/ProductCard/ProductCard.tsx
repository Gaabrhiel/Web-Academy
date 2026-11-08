
import Image from "next/image";
import type { Product } from "../../types/products";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className='col'>
      <div className='card h-100 border-0 shadow-sm rounded-4 overflow-hidden'>
        <Image
          src={product.fotos[0]}
          className='card-img-top object-fit-cover'
          alt={product.nome}
          width={300}
          height={350}
        />

        <div className='card-body d-flex flex-column p-3'>
          <h6 className='card-title fw-semibold mb-1'>
            {product.nome}
          </h6>

          <p className='fs-5 fw-bold mb-3 text-primary'>
            R$ {product.preco.toFixed(2)}
          </p>

          <button
            className='btn btn-primary d-block w-100 mt-auto rounded-3'
            type='button'
            onClick={() => onAddToCart(product)}
          >
            Adicionar no carrinho
          </button>
        </div>
      </div>
    </div>
  );
}
