let btn = document.getElementById("btn")
let focus = false
btn.addEventListener("click", function () {
    if (focus == false) {
        document.body.style.backgroundColor = "lightgray"
        document.getElementById("heading").style.fontSize = "40px"
        btn.innerHTML = "Remove Focus"
        focus = true
    } else {
        document.body.style.backgroundColor = "white"
        document.getElementById("heading").style.fontSize = "32px"
        btn.innerHTML = "Focus Mode"
        focus = false
    }
})
