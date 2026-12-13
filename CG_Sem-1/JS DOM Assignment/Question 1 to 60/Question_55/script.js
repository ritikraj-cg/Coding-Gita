let quotes = [
    { quote: "Stay hungry, stay foolish.", author: "Steve Jobs" },
    { quote: "Knowledge is power.", author: "Francis Bacon" },
    { quote: "Believe you can and you are halfway there.", author: "Theodore Roosevelt" }
]
document.getElementById("btn").addEventListener("click", function () {
    let index = Math.floor(Math.random() * quotes.length)
    document.getElementById("quote").innerHTML = quotes[index].quote
    document.getElementById("author").innerHTML = "- " + quotes[index].author
})
