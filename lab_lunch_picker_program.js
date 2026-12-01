// https://www.freecodecamp.org/espanol/learn/javascript-v9/lab-lunch-picker-program/build-a-lunch-picker-program

const lunches = []

function addLunchToEnd(arr, str){
    arr.push(str);
    console.log(`${str} added to the end of the lunch menu.`)
    return arr
}

function addLunchToStart(arr, str){
    arr.unshift(str)
    console.log( `${str} added to the start of the lunch menu.`)
    return arr
}

function removeLastLunch(arr){
    if (arr.length > 0) {
        let lastItem = arr.pop()
        console.log(`${lastItem} removed from the end of the lunch menu.`)
        return arr
    } else {
       console.log("No lunches to remove.")
       return arr  
    }
}

function removeFirstLunch(arr){
    if (arr.length > 0) {
        let firstItem = arr.shift()
        console.log(`${firstItem} removed from the start of the lunch menu.`)
        return arr
    } else {
        console.log("No lunches to remove.") 
        return arr
    }
}

function getRandomLunch(arr){
    let init = 0;
    let finish = arr.length;
    const numberRandom = Math.floor(Math.random() * (finish - init)) + init;
    if (arr.length > 0) {
        console.log(`Randomly selected lunch: ${arr[numberRandom]}`)
        return arr
    } else {
        console.log("No lunches available.")
        return arr
    }
}

function showLunchMenu(arr){
    if (arr.length > 0) {
        console.log(`Menu items: ${arr.join(", ")}`)
        return arr
    } else {
        console.log("The menu is empty.")
        return arr
    }
}

//console.log(showLunchMenu(lunches))
//console.log(addLunchToEnd(lunches, "Tacos"))
//console.log(addLunchToEnd(["Pizza", "Tacos"], "Burger"))
//lunches.push("Azucar", "Leche", "Huevos")
//console.log(removeFirstLunch(lunches))
//console.log(lunches)