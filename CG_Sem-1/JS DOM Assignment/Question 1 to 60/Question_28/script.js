let input = document.getElementById("input")
let count = document.getElementById("count")
input.addEventListener("input", function () {
    count.innerHTML = input.value.length
    if (input.value.length >= 25) input.style.border = "2px solid orange"
    else input.style.border = "1px solid gray"
})
