// Amyla Moore
let ferrariCar
let McLarenCar
let vcarbCar
let movingFerrai
let movingMcLaren
let movingVCARB


function preload() {
  ferrariCar = loadImage("assests/fCar.png")
  McLarenCar = loadImage("assests/mCar.png")
  vcarbCar = loadImage("assests/rbCar.png")
}


function setup() {
  createCanvas (2900, 450)

  movingFerrai = new raceCar(50, 17, ferrariCar)
  movingMcLaren = new raceCar(150, 20, McLarenCar)
  movingVCARB = new raceCar(250, 15, vcarbCar)
}


function draw() {
  background(100)
  fill('green')
  noStroke()
  rect(0,0, 2900, 50)
  rect(0, 400, 2900, 50)
  fill('white')
  rect(0, 45, 2900, 8)
  rect(0, 400, 2900, 8)

  movingFerrai.display()
  movingMcLaren.display()
  movingVCARB.display()

  movingFerrai.move()
  movingMcLaren.move()
  movingVCARB.move()
}


function raceCar (y, speed, img) {
  this.x = -400
  this.y = y
  this.sizeW = 200
  this.sizeH = 140
  this.speed = speed
  this.img = img

  this.display = function() {
    image(this.img, this.x, this.y, this.sizeW, this.sizeH)
 }

  this.move = function() {
    this.x = this.x + this.speed

    if (this.x > 2900) {
      this.speed = 2
    }

    if (movingVCARB.x > 1500){
      movingVCARB.speed = 0
    } 
  }
}