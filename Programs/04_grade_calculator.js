//Calculate the letter grade based on a numeric score. A: 90-100, B: 80-89, C: 70-79, D: 60-69, F: below 60.

function calculateLetterGrade(score) {
    if (score >= 90 && score <= 100) {
        return 'A';
    } else if (score >= 80 && score < 90) {
        return 'B';
    } else if (score >= 70 && score < 80) {
        return 'C';
    } else if (score >= 60 && score < 70) {
        return 'D';
    } else if (score < 60) {
        return 'F';
    } else {
        return 'Invalid score';
    }
}

// Example usage:
const score = 85;
const letterGrade = calculateLetterGrade(score);
console.log(`The letter grade for a score of ${score} is: ${letterGrade}`);


const marks = 90;
if(marks>=90 && marks<=100)
console.log("A");
else if (marks>=80 && marks<=89)
console.log("B");
else if (marks>=70 && marks<=79)
console.log("C");
else if (marks>=60 && marks<=69)
console.log("D");
else if (marks>=50 && marks<=59)
console.log("E");
else
console.log("F");