const numbers: number[] = [11, 7, 2, 15, 6];

numbers.sort((a, b) => b - a);

const max = numbers[0];
const secondMax = numbers[1];

const difference = max - secondMax;

console.log(difference);