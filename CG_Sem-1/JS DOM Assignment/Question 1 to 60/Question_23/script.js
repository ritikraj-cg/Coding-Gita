let message = document.getElementById("message")
let success = false
document.getElementById("btn").addEventListener("click", function () {
    if (success == false) {
        message.innerHTML = "Success!"; message.style.backgroundColor = "lightgreen"; success = true
    } else {
        message.innerHTML = "Error!"; message.style.backgroundColor = "lightcoral"; success = false
    }
})
