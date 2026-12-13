let square = document.getElementById("square")
document.addEventListener("keydown", function (event) {
    if (event.key >= "0" && event.key <= "9") {
        square.style.backgroundColor = "rgb(" + Math.floor(Math.random()*256) + "," + Math.floor(Math.random()*256) + "," + Math.floor(Math.random()*256) + ")"
    }
})
