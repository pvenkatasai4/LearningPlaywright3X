//Write a program to check if a given number is prime
function isPrime(num) {
    if (num <= 1) {
        return false; // Numbers less than or equal to 1 are not prime
    }
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; // If num is divisible by any number other than 1 and itself, it's not prime
        }
    }
    return true; // If no divisors were found, num is prime
}

if (isPrime(7)) {
    console.log("yes");
} else {
    console.log("no");
}

function print_all_leap_years(startYear, endYear) {
    for (let year = startYear; year <= endYear; year++) {
        if (year % 100 == 0) {
            if (year % 400 == 0) {
                console.log(year + " is a leap year");
            }
        } else if (year % 4 == 0) {
            console.log(year + " is a leap year");
        }
    }
}

print_all_leap_years(1000, 2020);

function print_all_prime_numbers_and_store_into_outputfile(startNum, endNum) {
    for (let num = startNum; num <= endNum; num++) {
        if (isPrime(num)) {
            console.log(num + " is a prime number");
        }
    }
}

print_all_prime_numbers_and_store_into_outputfile(1, 100000);

function save_output_to_file(filename, content) {
    const fs = require('fs');
    fs.writeFileSync(filename, content);
}

save_output_to_file('output.csv', 'This is the output content to be saved in the file, including all prime numbers and leap years.');



