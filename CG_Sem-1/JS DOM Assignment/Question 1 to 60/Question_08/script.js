let toggle = document.getElementById("toggle")
let dark = false
toggle.addEventListener("click", function () {
    if (dark == false) {
        document.body.style.backgroundColor = "black"
        document.body.style.color = "white"
        toggle.innerHTML = "Light Mode"
        dark = true
    } else {
        document.body.style.backgroundColor = "white"
        document.body.style.color = "black"
        toggle.innerHTML = "Dark Mode"
        dark = false
    }
})
