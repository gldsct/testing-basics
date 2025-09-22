import { caesarCipher } from "./caesarCipher.js";

test("Basic Cipher: abc equals def", () => {
    expect(caesarCipher("abc", 3)).toBe("def");
});

test("Basic Cipher: def equals ghi", () => {
    expect(caesarCipher("def", 3)).toBe("ghi");
});

test("Character Case Preservation: AbC equals DeF", () => {
    expect(caesarCipher("AbC", 3)).toBe("DeF");
});

test("Character Case Preservation: HeLLo", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("Character Wrapping: xyz equals abc", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("Non-alphabet Preservation: 'Hello, World!' equals 'Khoor, Zruog!'", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});