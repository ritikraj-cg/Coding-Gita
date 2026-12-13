let quotes = ["Keep learning.", "Practice makes progress.", "Dream big.", "Be consistent.", "Stay curious.", "Never give up."]
document.getElementById("btn").addEventListener("click", function () {
    let index = Math.floor(Math.random() * quotes.length)
    document.getElementById("quote").innerHTML = quotes[index]
})
