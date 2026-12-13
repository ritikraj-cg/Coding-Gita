let text = document.getElementById("text")
let remaining = document.getElementById("remaining")
text.addEventListener("input", function () {
    let left = 80 - text.value.length
    remaining.innerHTML = "Characters remaining: " + left
    if (left < 15) remaining.style.color = "red"
    else remaining.style.color = "black"
})
