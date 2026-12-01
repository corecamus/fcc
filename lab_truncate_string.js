// https://www.freecodecamp.org/espanol/learn/javascript-v9/lab-truncate-string/truncate-a-string

function truncateString(params, num) {
    if (params.length > num) {
        return params.slice(0, num) + "...";
    } else {
        return params;
    }
}

console.log(truncateString("A-tisket a-tasket A green and yellow basket", 8))