const numbers: number[] = [1, 2, 3, 4, 4, 5, 6, 6, 7];

let count: { [key: number]: number } = {};
let duplicates: number[] = [];

// Count occurrences
for (const num of numbers) {
    if (count[num]) {
        count[num]++;
    } else {
        count[num] = 1;
    }
}

// Find duplicate elements
for (const key in count) {
    if (count[key] > 1) {
        duplicates.push(Number(key));
    }
}

console.log(duplicates);