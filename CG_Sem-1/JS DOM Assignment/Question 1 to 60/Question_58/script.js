let goal = document.getElementById("goal")
let list = document.getElementById("list")
document.getElementById("add").addEventListener("click", function () {
    if (goal.value == "") return
    let li = document.createElement("li")
    li.innerHTML = goal.value + " "
    let btn = document.createElement("button")
    btn.innerHTML = "Delete"
    btn.addEventListener("click", function () { li.remove() })
    li.appendChild(btn)
    list.appendChild(li)
    goal.value = ""
})
