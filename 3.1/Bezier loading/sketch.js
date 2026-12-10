// Bezier loading
// Kaleb Bourgeois
// Date
// Function reference: https://github.com/peilingjiang/p5.bezier

let p5bezier;
let bezierCurve;
let bezierPoints = [];
let time;

const CURVECOUNT = 10;

let curves = [];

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
  generateCurves(CURVECOUNT, 1);
  renderCurves();
}



function animateCurves(speed) {
  time = frameCount * speed/100;
  bezierPoints[0][1] = height/2 * sin(time);
  bezierPoints[1][1] = height/2 * sin(time + HALF_PI) + height;
  bezierPoints[2][1] = height/2 * sin(time + PI) + height * 0.5;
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
  for(let i = 0; i < CURVECOUNT; i++) {
    curves[i].draw();
  }
  curves = [];
}

function setupCurves() {
  background(220);
  noFill();
}

