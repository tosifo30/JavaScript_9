// Assigment by tosifo

function addNumbers(a, b) {
  return a + b;
}
console.log(addNumbers(3, 5)); // 8

function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(7)); // Odd


function celsiusToFahrenheit(c) {
  return c * 1.8 + 32;
}
console.log(celsiusToFahrenheit(0)); // 32


// Done


function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(fullName("Tauseef", "Ahmad")); // Tauseef Ahmad


// Done


function square(num) {
  return num * num;
}
console.log(square(4)); // 16


// Done


function countVowels(str) {
  let count = 0;
  let vowels = "aeiouAEIOU";

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("Hello")); // 2

// Done


function maxOfThree(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}
console.log(maxOfThree(3, 9, 5)); // 9


// Done


function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("abc")); // cba


// Done


function isPalindrome(word) {
  let lower = word.toLowerCase();
  return lower === lower.split("").reverse().join("");
}
console.log(isPalindrome("Madam")); // true


// Done


function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log(factorial(5)); // 120

// Done

function largestInArray(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}
console.log(largestInArray([2, 9, 4, 1])); // 9


// Done

function evenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}
console.log(evenNumbers([1, 2, 3, 4])); // [2, 4]


// Done

function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;function countWords(sentence) {
  return sentence.trim().split(/\s+/).length;
}
console.log(countWords(" Hello world ")); // 2
}
console.log(sumArray([1, 2, 3])); // 6

// Done


function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000);
}
console.log(generateOTP()); // Random 4-digit OTP


// Done

function calculateGrade(marks) {
  if (marks >= 90) return "A";
  else if (marks >= 75) return "B";
  else if (marks >= 50) return "C";
  else return "Fail";
}
console.log(calculateGrade(82)); // B

// Done


function checkVotingEligibility(age) {
  return age >= 18 ? "Eligible" : "Not Eligible";
}
console.log(checkVotingEligibility(17)); // Not Eligible





