function calculating(){let getDigits = document.getElementById('input').value;
    document.getElementById('input').value = '';
    document.getElementById('input').focus();
    let display = document.getElementById('display');
    // run for loop 
    let result = 0;
    for(let i = 0; i < getDigits.length;i++){
        // we convert loop output to Number for adding 
        let convertedStringToNumber = Number(getDigits[i]);
        result = result + convertedStringToNumber;}
    display.textContent = result;
}