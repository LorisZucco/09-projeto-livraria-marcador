import { describe, expect, test } from "vitest";

import formatCurrency from "./currency";

describe("formatCurrency", () => {
  test("formata o preço com vírgula e duas casas decimais", () => {
    expect(formatCurrency(54.9)).toBe("R$ 54,90");
  });

  test("completa os centavos de um preço inteiro", () => {
    expect(formatCurrency(100)).toBe("R$ 100,00");
  });

  test("avisa qunado o preço não veio", () => {
    expect(formatCurrency(null)).toBe("Preço inválido");
  });
});
