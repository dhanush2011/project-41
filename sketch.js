
const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;
const Body = Matter.Body;
var ball;
var world,engine;
function preload()
{
	
}

function setup() {
	createCanvas(800, 700);


	engine = Engine.create();
	world = engine.world;

	//Create the Bodies Here.
  var balloptions={
	isStatic:false,
	restitution:0.3,
	friction:0,
	denscity:1.2
  }
  ball=Bodies.circle(200,200,20,balloptions)
       World.add(world,ball);
	   
	  

	Engine.run(engine);
	rectMode(CENTER);
	ellipseMode(RADIUS);
}


function draw() {
  background(0);
  ellipse(ball.position.x,ball.position.y,20);
  
  drawSprites();
 
}



