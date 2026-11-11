
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { favoritesApi } from "../../services/api";
import type { Product } from "../../types/products";

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const router = useRouter();

  const favoriteMutation = useMutation({
    mutationFn: async (product: Product) => {
      const response = await favoritesApi.post("/favoritos", product);
      return response.data;
    },
    onSuccess: () => {
      alert("Produto adicionado aos favoritos!");
    },
    onError: () => {
      alert("Erro ao adicionar produto aos favoritos.");
    },
  });

  const openProductDetails = () => {
    router.push(`/product/${encodeURIComponent(product.id)}`);
  };

  return (
    <div className="col">
      <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
        {product.fotos?.[0]?.src && (
          <button
            type="button"
            className="border-0 bg-transparent p-0 w-100"
            onClick={openProductDetails}
            aria-label={`Ver detalhes de ${product.nome}`}
            style={{ cursor: "pointer" }}
          >
            <Image
              src={product.fotos[0].src}
              className="card-img-top object-fit-cover"
              alt={product.fotos[0].titulo || product.nome}
              width={300}
              height={350}
              unoptimized
            />
          </button>
        )}

        <div className="card-body d-flex flex-column p-3">
          <h6 className="card-title fw-semibold mb-1">
            {product.nome}
          </h6>

          <p className="fs-5 fw-bold mb-3 text-primary">
            R$ {product.preco.toFixed(2)}
          </p>

          <div className="d-flex flex-column gap-2 mt-auto">
            <button
              className="btn btn-outline-danger rounded-3"
              type="button"
              disabled={favoriteMutation.isPending}
              onClick={() => favoriteMutation.mutate(product)}
            >
              {favoriteMutation.isPending
                ? "Salvando..."
                : "♡ Adicionar aos favoritos"}
            </button>

            <button
              className="btn btn-primary rounded-3"
              type="button"
              onClick={() => onAddToCart(product)}
            >
              Adicionar no carrinho
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
