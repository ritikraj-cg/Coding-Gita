let btn = document.getElementById("btn")
let high = false
btn.addEventListener("click", function () {
    if (high == false) {
        document.body.style.backgroundColor = "black"
        document.body.style.color = "yellow"
        btn.innerHTML = "Normal View"
        high = true
    } else {
        document.body.style.backgroundColor = "white"
        document.body.style.color = "black"
        btn.innerHTML = "High Contrast View"
        high = false
    }
})
