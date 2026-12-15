// Bezier loading
// Kaleb Bourgeois
// Dec 12th, 2026
// Function reference: https://github.com/peilingjiang/p5.bezier, reference and library used in this project

//Initalizing variables
let p5bezier;
let bezierPoints = [];
let anchorPoints = [];

//Defining curvecount constant to act as a global monitor of the amount of curves to draw
const CURVECOUNT = 5;
const PHASE_OFFSET = Math.PI/2; //Cant be a constant becasue it needs to be defined in setup

//Creating an array that stores all p5.bezier objects, an array is used to store Bezier instances and allow dynamic manipulation of the collection
let curves = [];

//Setup of canvas and p5.bezier objects
function setup() {
  frameRate(240);

  //Setting the canvas to a variable to set up p5.bezier
  let canvas = createCanvas(windowWidth, windowHeight);

  //Initalizing p5.bezier
  p5bezier = initBezier(canvas);

  //Creating two arrays, anchorPoints determines the points the bezier curve anchors to on the edges of the screen
  //bezierPoints determines the bezier curve's control points that direct the shape of the curve
  //These arrays are seperate to aid in shifting the curve, but not the anchor points
  //Although these arrays are mutable, having more than 3 control points will result in incomplete functionality
  anchorPoints = [ [width * 0.0, height * 0.7],[width * 1.0, height * 0.7]];
  bezierPoints = [[width * 0.30, height * -0.6],[width * 0.3, height * 1.5],[width * 0.80, height * 0.60]];
}

//Draw loop
function draw() {
  resetCanvas();
  animateCurves(1, height/2);
  generateCurves(CURVECOUNT, 2);
  renderCurves();
  displayFrameRate();
}

//Curve animation function
//Sin waves are used with transformations to allow smooth oscilations (I learnt this in precal30)
//This function needs to be before generateCurves() becasue this manipulates the array that the curves are drawn off of
function animateCurves(speed, amplitude) {
  let time = frameCount * speed/100;

  //Three distinct sin waves that manipulate the first three control points
  bezierPoints[0][1] = amplitude * Math.sin(time);
  bezierPoints[1][1] = amplitude * Math.sin(time + PHASE_OFFSET) + height;
  bezierPoints[2][1] = amplitude * Math.sin(time + PHASE_OFFSET * 2) + height * 0.5;
}

//Drawing multiple curves with different amouints and spacing
//Although creating new curve objects every frame is bloated, this method is more modular and readable compared to reusing objects
//With this method, it is understood that there will be stutters due to javascript garbage collection catching up
function generateCurves(amount, spacing) {
  curves = []; //Clearing the array so new curves can be properly added
  //A for loop is used to draw differing amount of curves
  for(let counter = 0; counter < amount;counter++) {

    //Deriving the amount to stretch the wave based on the iteraton and spacing value, in order to layer the waves
    let yStretch = 1 - counter * spacing/100;

    //Using map and an arrow function to create the translated control points based on ystretch
    //An arrow function is used because having an entire function to return multiplication would be excessive
    let translatedPoints = bezierPoints.map(bezierPoint => [bezierPoint[0], bezierPoint[1] *yStretch]);

    //Adding the anchor points to the begining and end of the array
    translatedPoints.unshift(anchorPoints[0]);
    translatedPoints.push(anchorPoints[1]);

    //Creating a new p5.bezier instance and adding that to the master curves array
    curves.push(p5bezier.new(translatedPoints));
  }
}

//Using a for loop to draw the curves to adapt based on the different amount of curves
function renderCurves() {
  for(let curve of curves) {
    curve.draw();
  }
}

//Encapsulation for basic setup for readibility
function resetCanvas() {
  background(220);
  noFill();
}

//Framerate display function in order to monitor performance of the sketch
//Within push/pop to keep the styling seperate
function displayFrameRate() {
  push();
  fill(0);
  noStroke();
  textSize(16);
  textAlign(LEFT, TOP);
  text(`FPS: ${Math.round(frameRate())}`, 10, 10);
  pop();
}

