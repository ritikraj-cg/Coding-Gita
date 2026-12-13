let task = document.getElementById("task")
let list = document.getElementById("list")
document.getElementById("add").addEventListener("click", function () {
    if (task.value == "") return
    let li = document.createElement("li")
    let span = document.createElement("span")
    span.innerHTML = task.value + " "
    let btn = document.createElement("button")
    btn.innerHTML = "Complete"
    btn.addEventListener("click", function () {
        span.style.textDecoration = "line-through"
        span.style.color = "gray"
    })
    li.appendChild(span)
    li.appendChild(btn)
    list.appendChild(li)
    task.value = ""
})
