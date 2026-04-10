function numOfDigits(number) {
    const str = number.toString()
    return str.length
}

function reverseString(str) {
    return str.split(" ").reverse().join(" ")
}

function moveCapitalsToFront(str) {
    let caps = ""
    let rest = ""
    for (let i = 0; i < str.length; i++) {
        const ch = str[i]
        if (ch >= "A" && ch <= "Z") {
            caps += ch
        } else {
            rest += ch
        }
    }
    return caps + rest
}

const digitsInput = document.getElementById("digits")
const digitsAnswer = document.getElementById("digits-ans")
const digitsSubmit = document.getElementById("digits-submit")

const reverseInput = document.getElementById("reverse")
const reverseAnswer = document.getElementById("reverse-ans")
const reverseSubmit = document.getElementById("reverse-submit")

const capitalsInput = document.getElementById("capitals")
const capitalsAnswer = document.getElementById("capitals-ans")
const capitalsSubmit = document.getElementById("capitals-submit")

digitsSubmit.addEventListener('click', () => {
    const input = digitsInput.value
    console.log(numOfDigits(input))
    digitsAnswer.innerHTML = numOfDigits(input)
})

reverseSubmit.addEventListener('click', () => {
    const input = reverseInput.value
    console.log(reverseString(input))
    reverseAnswer.innerHTML = reverseString(input)
})

capitalsSubmit.addEventListener('click', () => {
    const input = capitalsInput.value
    console.log(moveCapitalsToFront(input))
    capitalsAnswer.innerHTML = moveCapitalsToFront(input)
})





