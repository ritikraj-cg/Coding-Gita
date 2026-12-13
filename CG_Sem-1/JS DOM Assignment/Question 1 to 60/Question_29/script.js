let password = document.getElementById("password")
let count = document.getElementById("count")
password.addEventListener("input", function () {
    count.innerHTML = password.value.length
    if (password.value.length >= 8) count.style.color = "green"
    else count.style.color = "red"
})
