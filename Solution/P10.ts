const text: string = "s@atur!day";

// Remove all special characters
const result = text.replace(/[^a-zA-Z0-9]/g, "");

console.log(result);