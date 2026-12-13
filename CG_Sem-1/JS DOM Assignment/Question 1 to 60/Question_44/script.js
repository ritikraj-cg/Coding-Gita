let a = 0, b = 0
let scoreA = document.getElementById("a")
let scoreB = document.getElementById("b")
function update() {
    scoreA.innerHTML = a; scoreB.innerHTML = b
    scoreA.style.color = "black"; scoreB.style.color = "black"
    if (a > b) scoreA.style.color = "blue"
    else if (b > a) scoreB.style.color = "blue"
}
document.getElementById("addA").addEventListener("click", function () { a++; update() })
document.getElementById("addB").addEventListener("click", function () { b++; update() })
