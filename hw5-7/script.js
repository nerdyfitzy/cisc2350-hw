function numOfDigits(number) {
    const str = number.toString()
    return str.length
}

function reverseString(str) {
    return str.split(" ").reverse().join(" ")
}

const digitsInput = document.getElementById("digits")
const digitsAnswer = document.getElementById("digits-ans")
const digitsSubmit = document.getElementById("digits-submit")

const reverseInput = document.getElementById("reverse")
const reverseAnswer = document.getElementById("reverse-ans")
const reverseSubmit = document.getElementById("reverse-submit")

digitsSubmit.on('click', () => {
    const input = digitsInput.value
    digitsAnswer.innerHTML = numOfDigits(input)
})

reverseSubmit.on('click', () => {
    const input = reverseInput.value
    reverseAnswer.innerHTML = reverseString(input)
})





