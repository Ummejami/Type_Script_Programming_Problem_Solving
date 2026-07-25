const numbers: number[] = [0, 1, 2, 4, 5];

// Total numbers including the missing one
const n = numbers.length;

// Calculate expected sum
const expectedSum = (n * (n + 1)) / 2;

// Calculate actual sum
let actualSum = 0;

for (const num of numbers) {
    actualSum += num;
}

// Find missing number
const missingNumber = expectedSum - actualSum;

console.log(missingNumber);