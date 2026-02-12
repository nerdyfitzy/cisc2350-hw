const first = document.getElementById('first')
const second = document.getElementById('second')
const answer = document.getElementById('answer')

function changeAnswer(number) {
    answer.innerHTML = number
}

document.getElementById('add').on('click', () => {
    changeAnswer(first.value + second.value)
})

document.getElementById('subtract').on('click', () => {
    changeAnswer(first.value - second.value)
})

document.getElementById('multiply').on('click', () => {
    changeAnswer(first.value * second.value)
})

document.getElementById('divide').on('click', () => {
    changeAnswer(first.value / second.value)
})
