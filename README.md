# TypeScript Programming Problem Solving

This repository contains solutions to the **Road to SDET - Batch 18** TypeScript Programming assignment. All programs were developed using **TypeScript** in **Visual Studio Code**.

---

# Assignment Questions

## 1. Difference Between Maximum and Second Maximum

Given an array of numbers:

```typescript
const numbers: number[] = [11, 7, 2, 15, 6];
```

Write a TypeScript program to find the difference between the maximum value and the second maximum value.

**Expected Output:**

```
4
```

---

## 2. Sum of Prime Numbers

Calculate the sum of all prime numbers in an array.

**Expected Output**

```
20
```

---

## 3. Sum of Unique Elements After Removing Duplicates

Remove duplicate values from an array and calculate the sum of unique elements.

**Expected Output**

```
41
```

---

## 4. Find the Missing Number

Find the missing number using the formula:

```
n * (n + 1) / 2 - sumOfArray
```

**Expected Output**

```
3
```

---

## 5. Count Occurrence of Each Number

Count the occurrence of each number in an array.

**Expected Output**

```
1: 1
2: 2
3: 3
4: 4
```

---

## 6. Return Repetitive Elements

Return only the elements that appear more than once.

**Expected Output**

```
[4, 6]
```

---

## 7. Print Unique Characters from a String

Print all unique characters and count the total number of unique characters.

**Expected Output**

```
Unique characters: a, b, c
Total unique characters: 3
```

---

## 8. Print All Permutations of a String

Generate all possible permutations of a string.

**Expected Output**

```
cat
cta
act
atc
tac
tca

Total permutations: 6
```

---

## 9. Generate a Random Password

Generate a random password containing:

- At least one uppercase letter
- At least one lowercase letter
- At least one digit
- At least one special character

**Example Output**

```
A9@hjs7K
```

---

## 10. Remove All Special Characters

Remove all special characters from a string.

**Expected Output**

```
saturday
```

---

## 11. Remove All Vowels from a String

Remove all vowels from a string.

**Expected Output**

```
m sq ngnr
```

---

## 12. Check Valid Binary Number

Check whether a string is a valid binary number.

**Expected Output**

```
true
```

or

```
false
```

---

## 13. Extract Digits and Calculate Discounted Total

Extract numeric values from a paragraph and calculate the discounted total.

**Expected Output**

```
74375 tk
```

---

## 14. Currency Note Breakdown

Break an amount into the minimum number of currency notes.

**Expected Output**

```
500 x 1
20 x 2
5 x 1
1 x 1
```

---

## 15. Find 5-Mark and 10-Mark Questions

Find the number of 5-mark and 10-mark questions required to make exactly 100 marks.

**Expected Output**

```
5-mark questions: 10
10-mark questions: 5
```

---

# Project Structure

```
TypeScript-Problem-Solving/
│
├── Solution/
│   ├── P1.ts
│   ├── P2.ts
│   ├── P3.ts
│   ├── P4.ts
│   ├── P5.ts
│   ├── P6.ts
│   ├── P7.ts
│   ├── P8.ts
│   ├── P9.ts
│   ├── P10.ts
│   ├── P11.ts
│   ├── P12.ts
│   ├── P13.ts
│   ├── P14.ts
│   └── P15.ts
│
├── README.md
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

---

# Prerequisites

Before running the programs, install the following:

- Node.js
- npm
- TypeScript

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Go to the project folder:

```bash
cd TypeScript-Problem-Solving
```

Install TypeScript globally:

```bash
npm install -g typescript
```

Or install it locally:

```bash
npm install typescript --save-dev
```

Verify installation:

```bash
tsc --version
```

---

# Compile a TypeScript File

Example:

```bash
tsc Solution/P1.ts
```

This generates:

```
P1.js
```

---

# Run a Program

Using Node.js:

```bash
node Solution/P1.js
```

---

# Compile and Run Together

```bash
tsc Solution/P1.ts && node Solution/P1.js
```

---

# Google Sheet

All 15 TypeScript programs are documented sequentially in the following Google Sheet:

**Google Sheet Link**

```
https://docs.google.com/document/d/1-T-Jkiim4zifiKk4VtTpi0rTv67QjG66CdlqEiIfQ08/edit?usp=sharing
```

---

# Technologies Used

- TypeScript
- Node.js
- Visual Studio Code

---

# .gitignore

```
node_modules/
```

---

# Author

**Umme Jami**

Road to SDET - Batch 18
