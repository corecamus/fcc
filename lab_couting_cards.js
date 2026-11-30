let count = 0

function cardCounter(card){
    if (card == 2 || card == 3 || card == 4 || card == 5 || card == 6) {
        count += 1;
    } else if (card == "J" || card == "Q" || card == "K" || card == "A" || card == 1 || card == 10) {
        count-= 1;
    }

    if (count > 0) {
        return count + " Bet"
    } else {
        return count + " Hold"
    }
}

console.log(cardCounter(2))
console.log(cardCounter("J"))
console.log(cardCounter(9))
console.log(cardCounter(2))