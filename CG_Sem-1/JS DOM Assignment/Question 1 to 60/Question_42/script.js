let value = 0
let number = document.getElementById("number")
function update() {
    number.innerHTML = value
    if (value > 50) number.style.color = "green"
    else if (value < 0) number.style.color = "red"
    else number.style.color = "black"
}
document.getElementById("plus").addEventListener("click", function () { value += 10; update() })
document.getElementById("minus").addEventListener("click", function () { value -= 10; update() })
