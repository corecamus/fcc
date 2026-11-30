let email = "bocajuniors@gmail.com"

function maskEmail(){

    let foundarr = email.slice(0, email.indexOf("@"))
    let foundDotCom = email.slice(email.indexOf("@"))   
    let mask = foundarr.slice(1, email.indexOf("@") - 1)

    return foundarr.slice(0,1) + mask.replace(mask, "*").repeat(mask.length) + foundarr.slice(-1) + foundDotCom;

}

console.log(maskEmail(email))