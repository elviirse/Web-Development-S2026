// Write a program that prompts the user to enter the lengths of three sides of a triangle and determines
// the type of triangle based on the side lengths.
// The program should classify the triangle as equilateral (all sides are equal),
// isosceles (two sides are equal), or scalene (no sides are equal).
// Print the result on the HTML document.

// try to use &&, || and ! operators

const sideA = Number(prompt(`Enter the length of side A: `));
const sideB = Number(prompt(`Enter the length of side B: `));
const sideC = Number(prompt(`Enter the length of side C: `));

// && = and
if (sideA === sideB && sideB === sideC) {
  document.getElementById("target").textContent =
    "The triangle is equilateral!";
}
// || = or
else if (sideA === sideB || sideB === sideC || sideA === sideC) {
  document.getElementById("target").textContent = "The triangle is isosceles!";
}

// !== = not
else if (sideA !== sideB && sideB !== sideC && sideA !== sideC) {
  document.getElementById("target").textContent = "the triangle is scalene!";
}
