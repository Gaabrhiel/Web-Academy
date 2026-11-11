
"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { favoritesApi } from "../services/api";
import type { Product } from "../types/products";

export default function FavoritesPage() {
  const queryClient = useQueryClient();

  const {
    data: favorites = [],
    isLoading,
    isError,
  } = useQuery<Product[]>({
    queryKey: ["favorites"],
    queryFn: async () => {
      const response = await favoritesApi.get<Product[]>("/favoritos");

      return response.data.map((product) => ({
        ...product,
        preco: Number(product.preco),
      }));
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await favoritesApi.delete(`/favoritos/${encodeURIComponent(id)}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      alert("Produto removido dos favoritos!");
    },
    onError: () => {
      alert("Erro ao remover produto dos favoritos.");
    },
  });

  return (
    <main className="container py-5">
      <h2 className="mb-4">Meus favoritos ♡</h2>

      {isLoading && (
        <div className="alert alert-info">
          Carregando favoritos...
        </div>
      )}

      {isError && (
        <div className="alert alert-danger">
          Erro ao carregar os favoritos.
        </div>
      )}

      {!isLoading && !isError && favorites.length === 0 && (
        <div className="alert alert-secondary">
          Você ainda não possui produtos favoritos.
        </div>
      )}

      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {favorites.map((product) => (
          <div className="col" key={product.id}>
            <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
              {product.fotos?.[0]?.src && (
                <Image
                  src={product.fotos[0].src}
                  alt={product.nome}
                  width={300}
                  height={300}
                  className="card-img-top object-fit-cover"
                  unoptimized
                />
              )}

              <div className="card-body d-flex flex-column p-3">
                <h5 className="card-title">{product.nome}</h5>

                <p className="fs-5 fw-bold text-primary">
                  R$ {product.preco.toFixed(2)}
                </p>

                <button
                  type="button"
                  className="btn btn-outline-danger mt-auto rounded-3"
                  disabled={deleteMutation.isPending}
                  onClick={() => deleteMutation.mutate(product.id)}
                >
                  {deleteMutation.isPending
                    ? "Removendo..."
                    : "Remover dos favoritos"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
