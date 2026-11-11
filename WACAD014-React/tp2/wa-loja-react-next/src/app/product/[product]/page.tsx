
"use client";

import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { productsApi } from "../../services/api";
import type { Product } from "../../types/products";

export default function ProductDetailsPage() {
  const params = useParams<{ product: string }>();
  const router = useRouter();
  const productId = params.product;

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery<Product>({
    queryKey: ["product", productId],
    queryFn: async () => {
      const response = await productsApi.get<Product>(
        `/produto/${encodeURIComponent(productId)}`
      );

      return {
        ...response.data,
        preco: Number(response.data.preco),
      };
    },
  });

  if (isLoading) {
    return (
      <main className="container py-5">
        <div className="alert alert-info">
          Carregando produto...
        </div>
      </main>
    );
  }

  if (isError || !product) {
    return (
      <main className="container py-5">
        <div className="alert alert-danger">
          Não foi possível carregar o produto.
        </div>
        <button
          className="btn btn-primary"
          onClick={() => router.push("/")}
        >
          Voltar para a loja
        </button>
      </main>
    );
  }

  return (
    <main className="container py-5">
      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => router.push("/")}
      >
        ← Voltar
      </button>

      <div className="row g-4">
        <div className="col-md-6">
          {product.fotos?.[0]?.src && (
            <Image
              src={product.fotos[0].src}
              alt={product.nome}
              width={600}
              height={500}
              className="img-fluid rounded-4 shadow-sm"
              unoptimized
            />
          )}
        </div>

        <div className="col-md-6">
          <h1 className="fw-bold">{product.nome}</h1>

          <p className="fs-3 fw-bold text-primary">
            R$ {product.preco.toFixed(2)}
          </p>

          <p className="text-muted">
            {("descricao" in product && typeof product.descricao === "string")
              ? product.descricao
              : "Sem descrição disponível."}
          </p>
        </div>
      </div>
    </main>
  );
}
