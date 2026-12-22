// Other examples


async function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);
}

// Bunny ears example
function bunnyEars(num) {
  if (num === 0) {
    return 0; 
  }

  return 2 + bunnyEars(num - 1);
}

console.log(bunnyEars(10));

// Triangle example
function triangleCalc(rows) {
  if (rows === 0) {
    return 0;
  }
  return rows + triangleCalc(rows - 1);
}

console.log(triangleCalc(3));