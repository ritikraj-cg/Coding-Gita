let colors = ["red", "blue", "green", "orange", "purple", "pink"]
document.getElementById("btn").addEventListener("click", function () {
    let index = Math.floor(Math.random() * colors.length)
    document.getElementById("box").style.backgroundColor = colors[index]
})
