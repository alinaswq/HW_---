// Завдання 1
let numbers = [1, 2, 3];
numbers[1] = 10; 
console.log(numbers);

// Завдання 2
let strings = ["apple", "banana", "cherry"];
strings.push("orange"); 
console.log(strings);

// Завдання 3
let nums = [5, 10, 15, 20];
let sum = 0;
for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
}
console.log(sum); 

// Завдання 4
let fiveNumbers = [2, 4, 6, 8, 10];
for (let i = 0; i < fiveNumbers.length; i++) {
    console.log(fiveNumbers[i]);
}

// Завдання 5
let words = ["cat", "elephant", "banana", "dog", "computer"];
for (let i = 0; i < words.length; i++) {
    if (words[i].length > 5) {
        console.log(words[i]);
    }
}

// Завдання 6
let tenNumbers = [3, 7, 2, 9, 12, 5, 8, 10, 1, 4];
let max = tenNumbers[0];
for (let i = 1; i < tenNumbers.length; i++) {
    if (tenNumbers[i] > max) {
        max = tenNumbers[i];
    }
}
console.log(max); 

// Завдання 7
let numbersArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbersArray.length; i++) {
    if (numbersArray[i] % 2 === 0) {
        console.log(numbersArray[i]);
    }
}