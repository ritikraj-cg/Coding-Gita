let para = document.getElementById("para")
let changed = false
document.getElementById("btn").addEventListener("click", function () {
    if (changed == false) {
        para.style.color = "white"; para.style.backgroundColor = "black"; changed = true
    } else {
        para.style.color = "black"; para.style.backgroundColor = "white"; changed = false
    }
})
