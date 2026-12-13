let item = document.getElementById("item")
let list = document.getElementById("list")
document.getElementById("add").addEventListener("click", function () {
    if (item.value == "") return
    let li = document.createElement("li")
    li.innerHTML = item.value + " "
    let btn = document.createElement("button")
    btn.innerHTML = "Remove"
    btn.addEventListener("click", function () { li.remove() })
    li.appendChild(btn)
    list.appendChild(li)
    item.value = ""
})
