const numbers: number[] = [11, 15, 2, 7, 6];

let sum = 0;

for (const num of numbers) {
    let isPrime = true;

    if (num < 2) {
        isPrime = false;
    } else {
        for (let i = 2; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    if (isPrime) {
        sum += num;
    }
}

console.log(sum);