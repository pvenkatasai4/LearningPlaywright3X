let i = 1;
let result = i++ + ++i;
console.log(result, i); // Output: 4, 3
const data = require('fs').readFileSync('C:\\Users\\vsper\\OneDrive - Bombay Andhra\\Desktop\\LEARNINGPLAYWRIGHT3X\\chapter_01_Basics\\sai.txt', 'utf8');
console.log(data);
let input_values = data.trim().split(" ").map(Number);
let value1 = input_values[0];
let value2 = input_values[1];
let value3 = input_values[2];
console.log(value1, value2, value3);