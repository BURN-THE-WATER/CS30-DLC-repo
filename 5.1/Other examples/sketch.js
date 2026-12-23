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

// Skipped to last example.
function countSeven(num) {
  if (num === 0) {
    return 0;
  }
  if (num % 10 === 7) {
    return 1 + countSeven(Math.floor(num/10));
  }
  else {
    return countSeven(Math.floor(num/10));
  }
}

console.log(countSeven(7712));

/*

is number 0?
  return nothing

is last digit 7?
  yes- one + count rest with digit removed (floor rounding)

not:
  count rest with digit removed (floor rounding)


break condition: highest place value has been counted
*/

//fractal tree
function drawFractalTree() {

}

/* 
Every branch wil have one in and two out
Detail counter
draw 2 branches given a start point and angle


*/