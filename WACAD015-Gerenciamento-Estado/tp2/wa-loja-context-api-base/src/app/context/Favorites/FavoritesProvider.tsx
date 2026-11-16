
'use client'

import {
  createContext,
  useContext
} from 'react'

import {
  useQuery,
  useMutation,
  useQueryClient
} from '@tanstack/react-query'

import type { ReactNode } from 'react'
import type { Product } from '../../types/product'

import { calculateDiscountedPrice } from '../../helpers'
import { useAuthContext } from '../Auth/AuthProvider'

import {
  getFavorites,
  addFavorite,
  removeFavorite
} from '../../services/favorites'

interface FavoritesContextType {
  favorites: Product[]
  isFavorite: (id: string) => boolean
  remove: (id: string) => void
  add: (product: Product) => void
  total: number
  isLoading: boolean
}

export const FavoritesContext = createContext<
  FavoritesContextType | undefined
>(undefined)

interface FavoritesProviderProps {
  children: ReactNode
}

export function FavoritesProvider({
  children
}: FavoritesProviderProps) {
  const queryClient = useQueryClient()
  const { email } = useAuthContext()

  const {
    data: favorites = [],
    isLoading
  } = useQuery<Product[]>({
    queryKey: ['favorites', email],
    queryFn: () => getFavorites(email!),
    enabled: Boolean(email)
  })

  const addMutation = useMutation({
    mutationFn: (product: Product) =>
      addFavorite(product, email!),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['favorites', email]
      })
    },

    onError: (error) => {
      console.error('Erro ao adicionar favorito:', error)
    }
  })

  const removeMutation = useMutation({
    mutationFn: (productId: string) =>
      removeFavorite(productId, email!),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['favorites', email]
      })
    },

    onError: (error) => {
      console.error('Erro ao remover favorito:', error)
    }
  })

  const isFavorite = (id: string) => {
    return favorites.some((item) => item.id === id)
  }

  const add = (product: Product) => {
    if (email && !isFavorite(product.id)) {
      addMutation.mutate(product)
    }
  }

  const remove = (id: string) => {
    if (email) {
      removeMutation.mutate(id)
    }
  }

  const total = favorites.reduce((acc, product) => {
    return (
      acc +
      calculateDiscountedPrice(
        Number(product.preco),
        product.desconto
      )
    )
  }, 0)

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isFavorite,
        remove,
        add,
        total,
        isLoading
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext)

  if (!context) {
    throw new Error(
      'useFavoritesContext deve ser utilizado dentro de FavoritesProvider'
    )
  }

  return context
}
