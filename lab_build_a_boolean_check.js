// https://www.freecodecamp.org/espanol/learn/javascript-v9/lab-boolean-check/build-a-boolean-check-function

function booWho(args){
    if (args === Boolean(args)) {
        return true;
    } else {
        return false;
    }
}

console.log(booWho(1))
console.log(booWho("Arquetipo"))
console.log(booWho(true))
console.log(booWho(false))