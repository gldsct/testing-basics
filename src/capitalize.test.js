import { capitalize } from "./capitalize.js";

test("abc equals Abc", () => {
    expect(capitalize("abc")).toBe("Abc");
});

test("Abc equals Abc", () => {
    expect(capitalize("Abc")).toBe("Abc");
});

test("ABC equals ABC", () => {
    expect(capitalize("ABC")).toBe("ABC");
});

test("aBC equals ABC", () => {
    expect(capitalize("aBC")).toBe("ABC");
});

test("Throw error for non-strings", () => {
    expect(() => capitalize(123)).toThrow(Error);
});