function capitalize (str) {
    if (typeof str !== "string") throw new Error("Only strings are allowed.");
    return str[0].toUpperCase() + str.slice(1);
}

export { capitalize };