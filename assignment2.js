function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}
let day1 = "Monday";
let temp1 = 22;
let temp1F = celsiusToFahrenheit(temp1);

let day2 = "Tuesday";
let temp2 = 11;
let temp2F = celsiusToFahrenheit(temp2);

let day3 = "Wednesday";
let temp3 = 15;
let temp3F = celsiusToFahrenheit(temp3);

let day4 = "Thursday";
let temp4 = 26;
let temp4F = celsiusToFahrenheit(temp4);

let day5 = "Friday";
let temp5 = 31;
let temp5F = celsiusToFahrenheit(temp5);

document.getElementById("forecast").innerHTML =
    "<p>" + day1 + ": " + temp1 + "°C - " + temp1F.toFixed(1) + "°F</p>" +
    "<p>" + day2 + ": " + temp2 + "°C - " + temp2F.toFixed(1) + "°F</p>" +
    "<p>" + day3 + ": " + temp3 + "°C - " + temp3F.toFixed(1) + "°F</p>" +
    "<p>" + day4 + ": " + temp4 + "°C - " + temp4F.toFixed(1) + "°F</p>" +
    "<p>" + day5 + ": " + temp5 + "°C - " + temp5F.toFixed(1) + "°F</p>";