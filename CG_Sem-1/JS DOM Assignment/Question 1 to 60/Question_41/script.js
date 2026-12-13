let number = document.getElementById("number")
let value = 0
function update() {
    number.innerHTML = value
    if (value > 0) number.style.color = "green"
    else if (value < 0) number.style.color = "red"
    else number.style.color = "black"
}
document.getElementById("increase").addEventListener("click", function () { value++; update() })
document.getElementById("decrease").addEventListener("click", function () { value--; update() })
document.getElementById("reset").addEventListener("click", function () { value = 0; update() })
