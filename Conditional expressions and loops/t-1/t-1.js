// Write a program that prompts the user for a temperature in Celsius and converts it to Fahrenheit and Kelvin.
// The program should then display the converted temperatures in an HTML document.

//Calculate the temperature in Fahrenheit by using the formula: F = (C * 9/5) + 32,
// where F is the temperature in Fahrenheit and C is the temperature in Celsius.

const Celsius = Number(prompt('Whats the tempurate in Celsius?:'));

const Fahrenheit = (Celsius * 9) / 5 + 32;
const Kelvin = Celsius + 273.15;

document.getElementById('result').textContent =
  `${Celsius} in Celsius is ${Fahrenheit} in Fahrenheits and in Kelvins ${Kelvin}`;
