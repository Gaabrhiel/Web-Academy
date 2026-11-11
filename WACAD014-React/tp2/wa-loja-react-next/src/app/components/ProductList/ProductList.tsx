
import ProductCard from "../ProductCard/ProductCard";
import type { Product } from "../../types/products";

type ProductListProps = {
  products: Product[];
  onAddToCart: (product: Product) => void;
};

export default function ProductList({
  products,
  onAddToCart,
}: ProductListProps) {
  return (
    <div className='row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4'>
      {products.map((product: Product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
