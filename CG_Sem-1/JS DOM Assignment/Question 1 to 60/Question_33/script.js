let form = document.getElementById("form")
form.addEventListener("submit", function (event) {
    event.preventDefault()
    form.innerHTML = "Feedback received"
})
