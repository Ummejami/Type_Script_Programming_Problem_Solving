const text: string = "abcaabbcc";

// Store unique characters
const uniqueChars = new Set<string>();

for (const ch of text) {
    uniqueChars.add(ch);
}

// Print unique characters
console.log("Unique characters:", [...uniqueChars].join(", "));

// Print total number of unique characters
console.log("Total unique characters:", uniqueChars.size);