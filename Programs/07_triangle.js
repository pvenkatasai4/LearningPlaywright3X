//Write a program that takes three sides of a triangle and classifies it as Equilateral, Isosceles, or Scalene.


//Write a program that takes three sides of a triangle and classifies it as Equilateral, Isosceles, or Scalene. with out using functions only loops



let data = "10 10 12";
let sides = data.split(" ").map(Number);
let side1 = sides[0];
let side2 = sides[1];
let side3 = sides[2];
if (side1 <= 0 || side2 <= 0 || side3 <= 0) {
    console.log("Invalid triangle sides");
} else if (side1 === side2 && side2 === side3) {
    console.log("Equilateral");
} else if (side1 === side2 || side2 === side3 || side1 === side3) {
    console.log("Isosceles");
} else {
    console.log("Scalene");
}


let scores = [10, 20, 30, 40, 50,100, 80, 90, 70, 60];
let grades = scores.map(s => s>70 ?  "pass" : "fail");
console.log(grades);
let grades2 = scores.filter(s => s>70);
console.log(grades2);
let total = scores.reduce((acc, curr) => acc + curr, 0);
console.log(total);

//sorting the array
let sortedScores = scores.sort((a, b) => a - b);
console.log(sortedScores);
console.log(sortedScores.slice(2, 5));

const arr = [1, 2, 3, 4, 5];
console.log(arr.filter(num=>num>=5));

console.log(typeof NaN);

let x = 5;
console.log(x);


const arr1 = [1, 2, 3];
arr.push(4);
console.log(arr);

console.log(0 ?? 'hello');


let a = 5;
let b = a++;
console.log(a, b);


if ('') { console.log('yes'); } else { console.log('no'); }
