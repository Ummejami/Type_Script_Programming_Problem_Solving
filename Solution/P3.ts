const numbers: number[] = [11, 7, 7, 11, 2, 15, 6, 6];
const uniqueNumbers = [...new Set(numbers)];
let sum = 0;
for (const num of uniqueNumbers) {
    sum += num;
}
console.log(sum);