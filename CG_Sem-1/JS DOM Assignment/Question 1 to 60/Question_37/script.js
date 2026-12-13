let box = document.getElementById("box")
document.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        box.innerHTML = "Enter key detected"
        box.style.backgroundColor = "teal"
    }
})
