let btn = document.getElementById("btn")
let show = true
btn.addEventListener("click", function () {
    if (show == true) {
        btn.innerHTML = "Hide"; btn.style.backgroundColor = "orange"; show = false
    } else {
        btn.innerHTML = "Show"; btn.style.backgroundColor = "lightblue"; show = true
    }
})
