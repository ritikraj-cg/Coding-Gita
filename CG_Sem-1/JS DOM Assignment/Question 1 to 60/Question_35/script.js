let form = document.getElementById("form")
form.addEventListener("submit", function (event) {
    event.preventDefault()
    let comment = document.getElementById("comment")
    if (comment.value == "") return
    let li = document.createElement("li")
    li.innerHTML = comment.value
    document.getElementById("list").appendChild(li)
    comment.value = ""
})
