let img;
let canvas;
let objects = [];
let modelStatus = false;
let objectDetector;

function preload() {
    img = loadImage("dogCat.jpg");
}

function setup() {
    canvas = createCanvas(img.width, img.height);
    canvas.center();

    objectDetector = ml5.objectDetector("cocossd", modelLoaded);
    document.getElementById("status").innerHTML = "Status: detectando objetos";
}

function draw() {
    image(img, 0, 0, 640, 420);
    fill("red");
    text("Dog", 45, 75);
    noFill();
    stroke("red");
    rect(30, 60, 450, 350);
}

function modelLoaded() {
    console.log("Modelo carregado!");
    modelStatus = true;
    objectDetector.detect(img, gotResult);
}

function gotResult() {
    
}