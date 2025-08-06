function temperature() {
    var celsius = document.getElementById("celsius").value;
    var fahrenheit = (celsius * 9 / 5) + 32;
    document.getElementById("fahrenheit").value = fahrenheit.toFixed(2);
}

function weight() {
    var kg = document.getElementById("kilo").value;
    var pounds = kg * 2.205;
    document.getElementById("pounds").value = pounds.toFixed(2);
}

function distance() {
    var km = document.getElementById("km").value;
    var miles = km * 0.62137;
    document.getElementById("miles").value = miles.toFixed(2);
}

// Event listeners
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("convert-temperature").addEventListener("click", temperature);
    document.getElementById("convert-weight").addEventListener("click", weight);
    document.getElementById("convert-distance").addEventListener("click", distance);
});
