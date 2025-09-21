import { calculator } from "./calculator.js";

test("Add 2 positive numbers: 2 + 2 = 4", () => {
    expect(calculator.add(2, 2)).toBe(4);
});

test("Add to 0: 0 + 9 = 9", () => {
    expect(calculator.add(0, 9)).toBe(9);
});

test("Add negative numbers: -8 + 3 = -5", () => {
    expect(calculator.add(-8, 3)).toBe(-5);
});

test("Subtract 2 positive numbers: 2 - 2 = 0", () => {
    expect(calculator.subtract(2, 2)).toBe(0);
});

test("Subtract for negative result: 2 - 6 = -4", () => {
    expect(calculator.subtract(2, 6)).toBe(-4);
});

test("Subtract from negative number: -4 - 8 = -12", () => {
    expect(calculator.subtract(-4, 8)).toBe(-12);
});

test("Divide 2 positive numbers: 2 / 2 = 1", () => {
    expect(calculator.divide(2, 2)).toBe(1);
});

test("Divide 2 positive numbers: 8 / 3 = 2.667", () => {
    expect(calculator.divide(8, 3)).toBeCloseTo(2.667);
});

test("Divide negative numerator: -8 / 2 = 4", () => {
    expect(calculator.divide(-8, 2)).toBe(-4);
});

test("Divide denominator > numerator: 2 / 4 = 0.5", () => {
    expect(calculator.divide(2, 4)).toBeCloseTo(0.5);
});

test("Multiply 2 positive numbers: 2 * 2 = 4", () => {
    expect(calculator.multiply(2, 2)).toBe(4);
});

test("Multiply with negative number: -2 * 4 = -8", () => {
    expect(calculator.multiply(-2, 4)).toBe(-8);
});

test("Multiply with negative numbers: -3 * -6 = 18", () => {
    expect(calculator.multiply(3, 6)).toBe(18);
});