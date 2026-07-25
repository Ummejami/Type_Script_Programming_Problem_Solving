const numbers: number[] = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];

let count: { [key: number]: number } = {};

for (const num of numbers) {
    if (count[num]) {
        count[num]++;
    } else {
        count[num] = 1;
    }
}

for (const key in count) {
    console.log(`${key}: ${count[key]}`);
}