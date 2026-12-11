// Bezier loading
// Kaleb Bourgeois
// Dec 10th, 2026
// Function reference: https://github.com/peilingjiang/p5.bezier

//Initalizing variables
let p5bezier;
let bezierPoints = [];
let anchorPoints = [];
let time;

//Defining curvecount constant to act as a global monitor of the amount of curves to draw
const CURVECOUNT = 5;

//Creating an array that stores all p5.bezier objects, a list is used because of the functions you can apply to a list (push, pop, unshift, map)
let curves = [];

//Setup of canvas and p5.bezier objects
async function setup() {
  frameRate(240);
  let canvas = createCanvas(windowWidth, windowHeight);

  //Initalizing p5.bezier
  p5bezier = initBezier(canvas);
  anchorPoints = [ [width * 0.0, height * 0.7],[width * 1.0, height * 0.7]];
  bezierPoints = [[width * 0.30, height * -0.6],[width * 0.3, height * 1.5],[width * 0.80, height * 0.60]];
}

function draw() {
  setupCurves();
  animateCurves(1);
  generateCurves(CURVECOUNT, 2);
  renderCurves();
  displayFrameRate();
}




function animateCurves(speed) {
  time = frameCount * speed/100;
  bezierPoints[0][1] = height/2 * Math.sin(time);
  bezierPoints[1][1] = height/2 * Math.sin(time + HALF_PI) + height;
  bezierPoints[2][1] = height/2 * Math.sin(time + PI) + height * 0.5;
}

function generateCurves(amount, spacing) {
  for(let counter = 0; counter < amount;counter++) {
    let yStretch = 1 + -counter * spacing/100;
    let translatedPoints = bezierPoints.map(bezierPoint => [bezierPoint[0], bezierPoint[1] *yStretch]);

    translatedPoints.unshift(anchorPoints[0]);
    translatedPoints.push(anchorPoints[1]);

    curves.push(p5bezier.new(translatedPoints));
  }
}

function renderCurves() {
  for(let i = 0; i < curves.length; i++) {
    curves[i].draw();
  }
  curves = [];
}

function setupCurves() {
  background(220);
  noFill();
}

function displayFrameRate() {
  push();
  fill(0);
  noStroke();
  textSize(16);
  textAlign(LEFT, TOP);
  text(`FPS: ${Math.round(frameRate())}`, 10, 10);
  pop();
}

