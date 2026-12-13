let task = document.getElementById("task")
let list = document.getElementById("list")
document.getElementById("add").addEventListener("click", function () {
    if (task.value == "") return
    let li = document.createElement("li")
    li.innerHTML = task.value + " "
    let btn = document.createElement("button")
    btn.innerHTML = "Delete"
    btn.addEventListener("click", function () { li.remove() })
    li.appendChild(btn)
    list.appendChild(li)
    task.value = ""
})
