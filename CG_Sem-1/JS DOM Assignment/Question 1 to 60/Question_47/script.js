let btn = document.getElementById("btn")
let reading = false
btn.addEventListener("click", function () {
    if (reading == false) {
        document.body.style.fontSize = "22px"
        document.body.style.backgroundColor = "cream"
        btn.innerHTML = "Exit Reading Mode"
        reading = true
    } else {
        document.body.style.fontSize = "16px"
        document.body.style.backgroundColor = "white"
        btn.innerHTML = "Reading Mode"
        reading = false
    }
})
