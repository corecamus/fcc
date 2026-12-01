// https://www.freecodecamp.org/espanol/learn/javascript-v9/lab-leap-year-calculator/build-a-leap-year-calculator

const year = 1900

function isLeapYear(year){
    return !(year % 100 == 0 && year % 400 != 0) && year % 4 == 0 ? `${year} is a leap year.` : `${year} is not a leap year.`
}

let result = isLeapYear(year)
console.log(result)

