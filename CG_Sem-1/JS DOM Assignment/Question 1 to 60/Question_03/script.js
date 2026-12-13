let box = document.getElementById("box")
let btn = document.getElementById("btn")
let changed = false
btn.addEventListener("click", function () {
    if (changed == false) {
        box.innerHTML = "The box is changed!"
        box.style.backgroundColor = "lightgreen"
        changed = true
    } else {
        box.innerHTML = "Hello, I am a box."
        box.style.backgroundColor = "lightblue"
        changed = false
    }
})
