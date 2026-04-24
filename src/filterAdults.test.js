import { describe, expect, it } from "vitest";
import { filterAdults } from "./filterAdults";

describe("filterAdults", () => {
  it("повертає лише користувачів 18+ для типового набору", () => {
    const users = [
      { name: "Анна", age: 17 },
      { name: "Богдан", age: 20 },
      { name: "Олена", age: 25 },
    ];
    expect(filterAdults(users)).toEqual([
      { name: "Богдан", age: 20 },
      { name: "Олена", age: 25 },
    ]);
  });

  it("граничний випадок: вік рівно 18 входить до результату", () => {
    const users = [{ name: "Іван", age: 18 }];
    expect(filterAdults(users)).toEqual([{ name: "Іван", age: 18 }]);
  });

  it("граничний випадок: порожній масив", () => {
    expect(filterAdults([])).toEqual([]);
  });
});
