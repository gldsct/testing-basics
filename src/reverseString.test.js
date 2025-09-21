import { reverseString } from "./reverseString.js";

test("xyz equals zyx", () => {
    expect(reverseString("xyz")).toBe("zyx");
});

test("abc equals cba", () => {
    expect(reverseString("abc")).toBe("cba");
});

test("ABC equals CBA", () => {
    expect(reverseString("ABC")).toBe("CBA");
})

test("AbC equals CbA", () => {
    expect(reverseString("AbC")).toBe("CbA");
})

test("123 equals 321 (string)", () => {
    expect(reverseString("123")).toBe("321");
});

test("Throw error for non-strings", () => {
    expect(() => reverseString(123)).toThrow(Error);
});