let search = document.getElementById("search")
let count = document.getElementById("count")
search.addEventListener("input", function () {
    count.innerHTML = search.value.length
    if (search.value.length > 40) { count.style.color = "red"; count.style.fontWeight = "bold" }
    else { count.style.color = "black"; count.style.fontWeight = "normal" }
})
