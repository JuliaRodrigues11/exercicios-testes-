// conta.test.js

describe("Conta Bancária - Testes Numéricos", () => {
    test("Exercício 1: Depósito simples", () => {
      let saldo = 0;
      saldo += 100;
      expect(saldo).toBe(100);
    });
  
    test("Exercício 2: Saque simples", () => {
      let saldo = 200;
      saldo -= 50;
      expect(saldo).toBe(150);
    });
  
    test("Exercício 3: Transferência entre contas", () => {
      let contaA = 500;
      let contaB = 200;
      let transferencia = 100;
  
      contaA -= transferencia;
      contaB += transferencia;
  
      expect(contaA).toBe(400);
      expect(contaB).toBe(300);
    });
  
    test("Exercício 4: Saldo maior que um valor", () => {
      let saldo = 0;
      saldo += 1000;
      expect(saldo).toBeGreaterThan(500);
    });
  
    test("Exercício 5: Saldo mínimo exigido", () => {
      let saldo = 30;
      saldo += 25;
      expect(saldo).toBeGreaterThanOrEqual(50);
    });
  
    test("Exercício 6: Conta no limite", () => {
      let saldo = 20;
      saldo -= 15;
      expect(saldo).toBeLessThan(10);
    });
  
    test("Exercício 7: Conta zerada", () => {
      let saldo = 300;
      saldo -= 300;
      expect(saldo).toBeLessThanOrEqual(0);
    });
  
    test("Exercício 8: Correção de arredondamento em juros", () => {
      let juros = 0.1 + 0.2;
      expect(juros).toBeCloseTo(0.3);
    });
  
    test("Exercício 9: Saldo negativo proibido", () => {
      let saldo = 100;
      saldo -= 150;
      expect(saldo).toBeLessThan(0);
    });
  });
  