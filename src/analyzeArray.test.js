import { analyzeArray } from "./analyzeArray.js";

test("Average value obtained", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("average", 4);
});

test("Minimum value obtained", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("min", 1);
});

test("Maximum value obtained", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("max", 8);
});

test("Array length obtained", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toHaveProperty("length", 6);
});