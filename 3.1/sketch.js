// Bezier loading
// Kaleb Bourgeois
// Date
// Function reference: https://github.com/peilingjiang/p5.bezier

let p5bezier
async function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  //Initalizing p5.bezier
  p5bezier = initBezier(canvas);
}

function draw() {
  background(220);
  noFill();
  stroke(12, 340, 60);
  p5bezier.draw([[85, 20],[10, 10],[90, 90],[15, 80], [20, 100],]);
}
