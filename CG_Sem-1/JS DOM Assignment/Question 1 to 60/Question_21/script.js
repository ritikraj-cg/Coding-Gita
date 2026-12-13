let box = document.getElementById("box")
let locked = true
document.getElementById("btn").addEventListener("click", function () {
    if (locked == true) {
        box.innerHTML = "Unlocked"; box.style.backgroundColor = "lightgreen"; locked = false
    } else {
        box.innerHTML = "Locked"; box.style.backgroundColor = "lightcoral"; locked = true
    }
})
