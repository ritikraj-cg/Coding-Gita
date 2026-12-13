let btn = document.getElementById("btn")
let warm = true
btn.addEventListener("click", function () {
    if (warm == true) {
        document.body.style.backgroundColor = "lightblue"
        document.body.style.color = "darkblue"
        btn.innerHTML = "Warm Theme"
        warm = false
    } else {
        document.body.style.backgroundColor = "moccasin"
        document.body.style.color = "darkred"
        btn.innerHTML = "Cool Theme"
        warm = true
    }
})
