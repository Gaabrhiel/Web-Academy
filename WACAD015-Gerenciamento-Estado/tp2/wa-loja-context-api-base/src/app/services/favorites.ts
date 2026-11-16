
import type { Product } from '../types/product'

const API_URL = 'http://localhost:3001/favorites'

interface FavoriteRecord {
  id: string
  productId: string
  userEmail: string
  product?: Product
}

function createFavoriteId(email: string, productId: string) {
  return `${email}__${productId}`
}

// Busca somente os favoritos do usuário autenticado
export async function getFavorites(email: string): Promise<Product[]> {
  const response = await fetch(
    `${API_URL}?userEmail=${encodeURIComponent(email)}`
  )

  if (!response.ok) {
    throw new Error('Erro ao buscar favoritos')
  }

  const records: FavoriteRecord[] = await response.json()

  return records
    .filter(
      (record) =>
        record.userEmail === email &&
        record.product !== undefined
    )
    .map((record) => record.product!)
}

// Adiciona um produto à lista de favoritos do usuário
export async function addFavorite(
  product: Product,
  email: string
): Promise<Product> {
  const favoriteId = createFavoriteId(email, product.id)

  const record: FavoriteRecord = {
    id: favoriteId,
    productId: product.id,
    userEmail: email,
    product
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(record)
  })

  if (!response.ok) {
    throw new Error('Erro ao adicionar favorito')
  }

  return product
}

// Remove somente o favorito do usuário autenticado
export async function removeFavorite(
  productId: string,
  email: string
): Promise<void> {
  const favoriteId = createFavoriteId(email, productId)

  const response = await fetch(
    `${API_URL}/${encodeURIComponent(favoriteId)}`,
    {
      method: 'DELETE'
    }
  )

  if (!response.ok) {
    throw new Error('Erro ao remover favorito')
  }
}
