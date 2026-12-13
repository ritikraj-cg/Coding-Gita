let colors = ["beige", "mintcream", "lavender"]
let names = ["Beige", "Mint", "Lavender"]
let index = 0
document.getElementById("btn").addEventListener("click", function () {
    document.body.style.backgroundColor = colors[index]
    index++
    if (index == colors.length) index = 0
    document.getElementById("btn").innerHTML = names[index]
})
