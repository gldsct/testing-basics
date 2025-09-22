function caesarCipher (str, shift) {
    let newStr = "";

    for (let i = 0; i < str.length; i++) {
        const charCode = str.charCodeAt(i);

        if (isAlphabet(charCode)) {
            const upperCaseChar = /[A-Z]/;
            const lowerCaseChar = /[a-z]/;
            
            if (str[i].match(upperCaseChar) && (charCode + shift) > 90) newStr += String.fromCharCode(charCode + shift - 26);
            else if (str[i].match(lowerCaseChar) && (charCode + shift) > 122) newStr += String.fromCharCode(charCode + shift - 26);
            else newStr += String.fromCharCode(str.charCodeAt(i) + shift);
        }
        else newStr += str[i];
    }

    return newStr;
}

function isAlphabet (charCode) {
    if ((charCode >= 97 && charCode <= 122) || (charCode >= 65 && charCode <= 90)) return true;
    return false;
}

export { caesarCipher };