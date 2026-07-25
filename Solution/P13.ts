const paragraph: string =
  "A Core i7 laptop price is 85000 tk and a gaming mouse price is 2500 tk. If I buy the laptop and 1 piece of mouse, what will be my total cost after giving 15% discount?";

// Extract all numbers
const numbers = paragraph.match(/\d+/g)?.map(Number);

if (numbers) {
    const laptopPrice = numbers[1];
    const mousePrice = numbers[2];
    const quantity = numbers[3];
    const discount = numbers[4];

    const total = laptopPrice + (mousePrice * quantity);

    const discountAmount = (total * discount) / 100;

    const finalCost = total - discountAmount;

    console.log(finalCost + " tk");
}