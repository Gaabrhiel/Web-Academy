
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { mockProducts } from '@/app/mocks/products'
import FavoriteItem from './FavoriteItem'

describe('FavoriteItem', () => {
  const mockedProduct = mockProducts[0]

  const renderFavoriteItem = (
    favoriteItem = mockedProduct,
    setFavorites = jest.fn(),
  ) => {
    return render(
      <table>
        <tbody>
          <FavoriteItem
            favoriteItem={favoriteItem}
            setFavorites={setFavorites}
          />
        </tbody>
      </table>,
    )
  }

  it('deve exibir o nome e a descrição do produto', () => {
    renderFavoriteItem()

    expect(screen.getByText(mockedProduct.nome)).toBeInTheDocument()
    expect(screen.getByText(mockedProduct.descricao)).toBeInTheDocument()
  })

  it('deve exibir a imagem com o texto alternativo correto', () => {
    renderFavoriteItem()

    const image = screen.getByAltText(mockedProduct.fotos[0].titulo)

    expect(image).toBeInTheDocument()
    expect(image).toHaveAttribute('width', '50')
    expect(image).toHaveAttribute('height', '50')
    expect(image).toHaveClass('rounded')
  })

  it('deve exibir o preço com desconto e duas casas decimais', () => {
    renderFavoriteItem()

    // Notebook: R$ 2300 com 15% de desconto = R$ 1955,00
    expect(screen.getByText('R$ 1955.00')).toBeInTheDocument()
  })

  it('deve exibir corretamente o percentual de desconto', () => {
    renderFavoriteItem()

    expect(screen.getByText('15%')).toBeInTheDocument()
  })

  it('deve apresentar o botão Remover com o estilo correto', () => {
    renderFavoriteItem()

    const button = screen.getByRole('button', { name: /remover/i })

    expect(button).toBeInTheDocument()
    expect(button).toBeEnabled()
    expect(button).toHaveClass('btn', 'btn-outline-danger', 'btn-sm')
  })

  it('deve chamar setFavorites ao clicar em Remover', async () => {
    const setFavorites = jest.fn()

    renderFavoriteItem(mockedProduct, setFavorites)

    await userEvent.click(
      screen.getByRole('button', { name: /remover/i }),
    )

    expect(setFavorites).toHaveBeenCalledTimes(1)
    expect(setFavorites).toHaveBeenCalledWith(expect.any(Function))
  })

  it('deve remover somente o produto selecionado da lista', async () => {
    const setFavorites = jest.fn()
    const favorites = [mockProducts[0], mockProducts[1], mockProducts[2]]

    renderFavoriteItem(mockProducts[0], setFavorites)

    await userEvent.click(
      screen.getByRole('button', { name: /remover/i }),
    )

    const updateFavorites = setFavorites.mock.calls[0][0]
    const updatedFavorites = updateFavorites(favorites)

    expect(updatedFavorites).toHaveLength(2)
    expect(updatedFavorites).not.toContain(mockProducts[0])
    expect(updatedFavorites).toContain(mockProducts[1])
    expect(updatedFavorites).toContain(mockProducts[2])
  })

  it('deve manter os demais produtos quando o ID não está na lista', async () => {
    const setFavorites = jest.fn()
    const favorites = [mockProducts[1], mockProducts[2]]

    renderFavoriteItem(mockProducts[0], setFavorites)

    const row = screen.getByRole('row')

    await userEvent.click(
      within(row).getByRole('button', { name: /remover/i }),
    )

    const updateFavorites = setFavorites.mock.calls[0][0]
    const updatedFavorites = updateFavorites(favorites)

    expect(updatedFavorites).toEqual(favorites)
  })
})
