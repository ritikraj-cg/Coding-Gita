let box = document.getElementById("box")
document.addEventListener("keydown", function (event) {
    if (event.code == "Space") {
        box.style.backgroundColor = "rgb(" + Math.floor(Math.random()*256) + "," + Math.floor(Math.random()*256) + "," + Math.floor(Math.random()*256) + ")"
    }
})
