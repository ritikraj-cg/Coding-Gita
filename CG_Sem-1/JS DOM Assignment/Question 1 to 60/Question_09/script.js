let quotes = ["Work hard and stay humble.", "Never stop learning.", "Small steps make big changes.", "Believe in yourself."]
let quote = document.getElementById("quote")
document.getElementById("btn").addEventListener("click", function () {
    let index = Math.floor(Math.random() * quotes.length)
    quote.innerHTML = quotes[index]
})
