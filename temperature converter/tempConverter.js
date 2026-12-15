// f = (c * (9/5)) + 32
// f = (C * 1.8) + 32
// C = (F - 32) *(5/9)
// C = (F - 32) / 1.8

// Write these functions:
//celsiusToFahrenheit(celsius) should convert Celsius to Fahrenheit and return the number.
//fahrenheitToCelsius(fahrenheit) should Fahrenheit to Celsius and return the number.
//formatTemperature(value, unit) should return display text such as "77 F" or "20 C".

// Sample checks:
// const fahrenheit = celsiusToFahrenheit(25);
// console.log(formatTemperature(fahrenheit, 'F'));
// const celsius = fahrenheitToCelsius(68);
// console.log(formatTemperature(celsius, 'C'));
// const freezingFahrenheit = celsiusToFahrenheit(0);
// console.log(formatTemperature(freezingFahrenheit, 'F'));
// const freezingCelsius = fahrenheitToCelsius(32);
// console.log(formatTemperature(freezingCelsius, 'C'));

function celsiusToFahrenheit(celsius) {
  const inFahrenheit = celsius * 1.8 + 32;
  return inFahrenheit;
}
function fahrenheitToCelsius(fahrenheit) {
  const inCelsius = (fahrenheit - 32) / 1.8;
  return inCelsius;
}
function formatTemperature(value, unit) {
  if (
    unit === "f" ||
    unit === "F" ||
    unit === "fahrenheit" ||
    unit === "Fahrenheit"
  ) {
    return `${value} F`;
  }
  if (
    unit === "c" ||
    unit === "C" ||
    unit === "celsius" ||
    unit === "Celsius"
  ) {
    return `${value} C`;
  } else {
    return `Invalid Input`;
  }
}
console.log(celsiusToFahrenheit(10));
console.log(fahrenheitToCelsius(50));
console.log(formatTemperature(celsiusToFahrenheit(10), "f"));
console.log(formatTemperature(50, "f"));
console.log(formatTemperature(fahrenheitToCelsius(50), "C"));
console.log(formatTemperature(10, "celsius"));
