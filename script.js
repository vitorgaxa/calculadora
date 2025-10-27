function caracter(caracter) {
    const inputValue = document.querySelector('.display').value
    
    document.querySelector('.display').value = inputValue + caracter

}

function clearDisplay() {
    document.querySelector('.display').value = ''
}


function invert() {
    const inputValue = document.querySelector('.display').value
    
    document.querySelector('.display').value = inputValue * -1
}

function resolution() {
    const inputValue = document.querySelector('.display').value

    document.querySelector('.display').value = eval(inputValue)
}