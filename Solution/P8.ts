const text: string = "cat";

let result: string[] = [];

function permute(remaining: string, current: string): void {

    if (remaining.length === 0) {
        result.push(current);
        return;
    }

    for (let i = 0; i < remaining.length; i++) {

        const ch = remaining[i];

        const next =
            remaining.slice(0, i) +
            remaining.slice(i + 1);

        permute(next, current + ch);
    }
}

permute(text, "");

console.log("Permutations:", result.join(", "));
console.log("Total permutations:", result.length);