const passwordLength: number = 8;



const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lower = "abcdefghijklmnopqrstuvwxyz";

const numbers = "0123456789";

const special = "!@#$%^&*()_+-=[]{}|;:,.<>?";



const allChars = upper + lower + numbers + special;



function randomChar(chars: string): string {

    const index = Math.floor(Math.random() * chars.length);

    return chars[index];

}



let password =

    randomChar(upper) +

    randomChar(lower) +

    randomChar(numbers) +

    randomChar(special);



// Fill remaining characters

while (password.length < passwordLength) {

    password += randomChar(allChars);

}



// Shuffle the password

password = password

    .split("")

    .sort(() => Math.random() - 0.5)

    .join("");



console.log("Generated Password:", password);