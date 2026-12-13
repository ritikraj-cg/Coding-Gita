let points = 0
let display = document.getElementById("points")
document.getElementById("add").addEventListener("click", function () {
    points++
    display.innerHTML = points
    if (points >= 20) display.style.color = "gold"
})
