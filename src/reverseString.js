function reverseString (str) {
    if (typeof str !== "string") throw new Error("Only strings are allowed.");
    let reversedStr = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversedStr += str[i];
    }
    return reversedStr;
}

export { reverseString };