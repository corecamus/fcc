// https://www.freecodecamp.org/espanol/learn/javascript-v9/lab-string-ending-checker/implement-a-string-ending-checker-function

function confirmEnding(params, params2){
    if (params.slice(-params2.length) === params2) {
        return true;
    } else {
        return false;
    }
}

console.log(confirmEnding("Congratulation", "on"));