let status = document.getElementById("status")
let online = false
document.getElementById("btn").addEventListener("click", function () {
    if (online == false) {
        status.innerHTML = "Online"; status.style.color = "green"; online = true
    } else {
        status.innerHTML = "Offline"; status.style.color = "gray"; online = false
    }
})
