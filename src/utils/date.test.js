import { test, describe, expect } from "vitest";

import formatDate from "./date";

describe("formatDate", () => {
  test("mostra a data no formato dd/mm/yyyy", () => {
    expect(formatDate("2027-03-12T20:00:00-03:00")).toBe("12/03/2027");
  });
  test("usa o dia de brasília em qualquer horário", () => {
    expect(formatDate("2027-03-12T23:00:00-03:00")).toBe("12/03/2027");
  });
  test("avisa quando a data está ausente", () => {
    expect(formatDate("")).toBe("Data a confirmar");
  });
});
