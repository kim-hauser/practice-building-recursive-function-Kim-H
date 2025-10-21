/* Instructions

Build a recursive function to reverse a string.

Tasks

1. Write a function named reverseString that takes a string as input.

2. The function should:

Return the string itself if it contains only one character (base case).

Use recursion to reverse the string by concatenating the last character
of the string with the result of the recursive call on the remaining part
of the string (recursive case).

3. Test the function with various string inputs to verify its correctness.

*/

const readlineSync = require('readline-sync');
let myString = readlineSync.question('Enter a word to reverse! ')

function flipString(myString){
    if (myString.length <= 1) {
        return myString;
    }
    const lastCharacter = myString[myString.length - 1];
    const restOfString = myString.substring(0, myString.length - 1);

    return lastCharacter + flipString(restOfString);  
}

console.log(flipString(myString));
