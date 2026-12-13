let animals = ["Lion", "Tiger", "Elephant", "Dog", "Cat", "Giraffe"]
document.getElementById("btn").addEventListener("click", function () {
    let index = Math.floor(Math.random() * animals.length)
    document.getElementById("animal").innerHTML = animals[index]
})
