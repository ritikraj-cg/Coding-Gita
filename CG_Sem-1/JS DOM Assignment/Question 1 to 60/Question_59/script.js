let note = document.getElementById("note")
let list = document.getElementById("list")
document.getElementById("add").addEventListener("click", function () {
    if (note.value == "") return
    let box = document.createElement("div")
    box.innerHTML = note.value + " "
    box.style.border = "1px solid gray"
    box.style.padding = "10px"
    box.style.margin = "8px"
    let btn = document.createElement("button")
    btn.innerHTML = "Delete"
    btn.addEventListener("click", function () { box.remove() })
    box.appendChild(btn)
    list.appendChild(box)
    note.value = ""
})
