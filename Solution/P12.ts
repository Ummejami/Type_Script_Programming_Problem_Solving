import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a binary number: ", (binary: string) => {

    const isBinary = /^[01]+$/.test(binary);

    console.log(isBinary);

    rl.close();
});