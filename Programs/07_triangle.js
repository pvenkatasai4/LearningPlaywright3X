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
