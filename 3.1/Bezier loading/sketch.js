// Bezier loading
// Kaleb Bourgeois
// Date
// Function reference: https://github.com/peilingjiang/p5.bezier

let p5bezier;
let bezierCurve;
let bezierPoints = [];
let translatedPoints = [];

const CURVECOUNT = 5;

let curves = [];

async function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  //Initalizing p5.bezier
  p5bezier = initBezier(canvas);
  bezierPoints = [ [width * 0.0, height * 0.5],[width * 0.40, height * -0.20],[width * 0.3, height * 1.5],[width * 0.80, height * 0.60],[width * 1.0, height * 0.55]];
  bezierPointsToTranslate = [[width * 0.40, height * -0.20],[width * 0.3, height * 1.5],[width * 0.80, height * 0.60]];
}

function draw() {
  background(220);
  noFill();
  // bezierCurve = p5bezier.new(bezierPoints);
  
  for(let counter = 0; counter <= CURVECOUNT;counter++) {
    let yStretch = 1 + -counter * 0.06;
    translatedPoints = bezierPointsToTranslate.map(bezierPoint => [bezierPoint[0], bezierPoint[1] *yStretch]); //Need to still fix distrubution 
    // curves.push(translatedPoints);

    translatedPoints.unshift(bezierPoints[0]);
    translatedPoints.push(bezierPoints[bezierPoints.length-1]);

    curves.push(p5bezier.new(translatedPoints)); // Somethings still wrong with making the curve object itself
  }

  for(let i = 0; i < 5; i++) {
    curves[i].draw();
    console.log(i);
  }

  time = frameCount * 0.02;

  // bezierPoints[1][1] = height * 0.2 * sin(time);
  // bezierPoints[2][1] = height * 0.2 * sin(time + HALF_PI) + height;
  // bezierPoints[3][1] = height * 0.2 * sin(time + PI) + height * 0.5;
}

