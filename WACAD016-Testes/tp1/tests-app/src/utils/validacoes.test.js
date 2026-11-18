
const {
  firstName,
  checkStockAvailability,
  calculateTotalPrice,
} = require('./validacoes');

describe('Testes da função firstName', () => {
  it('deve retornar o primeiro nome de um nome completo', () => {
    expect(firstName('Gabriel Batista Silva')).toBe('Gabriel');
  });

  it('deve retornar o primeiro nome quando houver apenas nome e sobrenome', () => {
    expect(firstName('Maria Oliveira')).toBe('Maria');
  });

  it('deve retornar o próprio nome quando não houver espaços', () => {
    expect(firstName('Gabriel')).toBe('Gabriel');
  });

  it('deve retornar o primeiro nome quando houver espaços extras entre os nomes', () => {
    expect(firstName('Ana   Paula Silva')).toBe('Ana');
  });

  it('deve ignorar espaços no início e no final do nome', () => {
    expect(firstName('  João Silva  ')).toBe('João');
  });

  it('deve retornar uma string vazia quando o nome estiver vazio', () => {
    expect(firstName('')).toBe('');
  });
});

describe('Testes da função checkStockAvailability', () => {
  it('deve retornar true quando há estoque suficiente', () => {
    expect(checkStockAvailability('laptop', 5)).toBe(true);
  });

  it('deve retornar true quando a quantidade é igual ao estoque', () => {
    expect(checkStockAvailability('laptop', 10)).toBe(true);
  });

  it('deve retornar false quando a quantidade supera o estoque', () => {
    expect(checkStockAvailability('laptop', 15)).toBe(false);
  });

  it('deve retornar false quando o produto está esgotado', () => {
    expect(checkStockAvailability('book', 1)).toBe(false);
  });

  it('deve retornar false quando o produto não existe', () => {
    expect(checkStockAvailability('monitor', 1)).toBe(false);
  });

  it('deve retornar false quando a quantidade é zero', () => {
    expect(checkStockAvailability('smartphone', 0)).toBe(false);
  });

  it('deve retornar false quando a quantidade é negativa', () => {
    expect(checkStockAvailability('tablet', -2)).toBe(false);
  });

  it('deve retornar true quando existe uma unidade disponível', () => {
    expect(checkStockAvailability('headphone', 1)).toBe(true);
  });
});

describe('Testes da função calculateTotalPrice', () => {
  it('deve calcular o total de um único produto', () => {
    const products = [
      { price: 10, quantity: 2 },
    ];

    expect(calculateTotalPrice(products)).toBe(20);
  });

  it('deve somar corretamente o total de vários produtos', () => {
    const products = [
      { price: 10, quantity: 2 },
      { price: 15, quantity: 3 },
    ];

    expect(calculateTotalPrice(products)).toBe(65);
  });

  it('deve retornar zero quando a lista estiver vazia', () => {
    expect(calculateTotalPrice([])).toBe(0);
  });

  it('deve retornar zero quando a quantidade for zero', () => {
    const products = [
      { price: 50, quantity: 0 },
    ];

    expect(calculateTotalPrice(products)).toBe(0);
  });

  it('deve calcular corretamente produtos com preços decimais', () => {
    const products = [
      { price: 12.5, quantity: 2 },
      { price: 5.5, quantity: 1 },
    ];

    expect(calculateTotalPrice(products)).toBeCloseTo(30.5);
  });

  it('deve considerar a quantidade individual de cada produto', () => {
    const products = [
      { price: 100, quantity: 1 },
      { price: 20, quantity: 5 },
      { price: 10, quantity: 3 },
    ];

    expect(calculateTotalPrice(products)).toBe(230);
  });

  it('deve calcular corretamente um produto com quantidade igual a um', () => {
    const products = [
      { price: 75, quantity: 1 },
    ];

    expect(calculateTotalPrice(products)).toBe(75);
  });

  it('deve calcular corretamente produtos gratuitos', () => {
    const products = [
      { price: 0, quantity: 3 },
      { price: 20, quantity: 2 },
    ];

    expect(calculateTotalPrice(products)).toBe(40);
  });
});
