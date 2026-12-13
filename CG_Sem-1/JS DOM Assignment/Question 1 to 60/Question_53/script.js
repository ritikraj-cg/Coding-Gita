let cities = ["Delhi", "Mumbai", "Jaipur", "Kolkata", "Chennai", "Darbhanga"]
document.getElementById("btn").addEventListener("click", function () {
    let index = Math.floor(Math.random() * cities.length)
    document.getElementById("city").innerHTML = "Your next destination: " + cities[index]
})
