let value = 15
let number = document.getElementById("number")
document.getElementById("minus").addEventListener("click", function () {
    if (value > 0) value--
    number.innerHTML = value
    if (value == 0) {
        document.getElementById("message").innerHTML = "Finished!"
        document.getElementById("message").style.color = "red"
    }
})
