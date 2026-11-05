
export const messages = {
  "pt-BR": {
    invalidData: "Dados inválidos.",
    invalidId: "ID inválido.",
    productNotFound: "Produto não encontrado.",
    listError: "Erro ao listar produtos.",
    createError: "Erro ao cadastrar produto.",
    readError: "Erro ao consultar produto.",
    updateError: "Erro ao atualizar produto.",
    deleteError: "Erro ao excluir produto.",
    deleteSuccess: "Produto excluído com sucesso.",
    apiRunning: "API de Produtos funcionando!"
  },

  "en-US": {
    invalidData: "Invalid data.",
    invalidId: "Invalid ID.",
    productNotFound: "Product not found.",
    listError: "Error listing products.",
    createError: "Error creating product.",
    readError: "Error retrieving product.",
    updateError: "Error updating product.",
    deleteError: "Error deleting product.",
    deleteSuccess: "Product deleted successfully.",
    apiRunning: "Products API is running!"
  }
};

export type Language = keyof typeof messages;
