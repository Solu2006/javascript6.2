function isvalidNumber(nomre) {
    if (nomre.startsWith("+7") && nomre.length === 11) {
        return true;
    } else {
        return false;
    } 
}
console.log(isvalidNumber("+7912345678"));