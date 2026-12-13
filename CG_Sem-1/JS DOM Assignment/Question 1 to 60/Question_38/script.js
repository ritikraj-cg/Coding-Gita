let box = document.getElementById("box")
let position = 0
document.addEventListener("keydown", function (event) {
    if (event.key == "ArrowRight") {
        position = position + 10
        box.style.marginLeft = position + "px"
    }
})
