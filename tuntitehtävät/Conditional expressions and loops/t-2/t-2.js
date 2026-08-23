// Write a program that calculates the distance between two points on a 2D plane and displays the result in an HTML document.
// The program should prompt the user for the coordinates of two points (x, y)
// and then calculate the Euclidean distance between them using the formula:
// distance = √((x2-x1)^2 + (y2-y1)^2)

// In total, there will be four prompts to input the x and y coordinates for the two points.
//You can do it also with fewer prompts if you use string methods like split().

const x1 = Number(prompt(`Give x1: `));
const x2 = Number(prompt(`Give x2: `));
const y1 = Number(prompt(`Give y1: `));
const y2 = Number(prompt(`Give x2: `));

const distance = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

document.querySelector(`#target`).innerText = distance;
