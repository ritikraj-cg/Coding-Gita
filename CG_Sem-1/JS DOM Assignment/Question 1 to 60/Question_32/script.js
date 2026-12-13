let form = document.getElementById("form")
form.addEventListener("submit", function (event) {
    event.preventDefault()
    let email = document.getElementById("email").value
    let message = document.getElementById("text").value
    document.getElementById("result").innerHTML = "Email: " + email + "<br>Message: " + message
})
