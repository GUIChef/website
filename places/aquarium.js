var c = document.getElementById("normalFish");
var ctx = c.getContext("2d");
var fishes = [];
var fishIndex=0;
var fishXYOB=[];
var frame=1;
var mouseX = 0;
var mouseY = 0;

//creates the mouseX and mouseY variables
c.addEventListener("mousemove", (event) => {
    const rect = c.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
});

//Draws a fish from all parameters 
function drawFish(x,y,bodyColor, tailColor, eyeColor, bodySize, tailSize, fishOrientation="1"){

    

    //body
    ctx.fillStyle=bodyColor;
    ctx.beginPath();
    ctx.ellipse(x,y,bodySize*25,bodySize*10,0,0,2*Math.PI);
    ctx.closePath();
    ctx.fill();

    //tail
    ctx.fillStyle=tailColor;
    ctx.beginPath();
    ctx.moveTo(x-bodySize*25*fishOrientation+10*fishOrientation,y);
    ctx.lineTo(x-bodySize*25*fishOrientation-tailSize*10*fishOrientation,y-tailSize*fishOrientation*10);
    ctx.lineTo(x-bodySize*25*fishOrientation-tailSize*10*fishOrientation,y+tailSize*fishOrientation*10);
    ctx.closePath();
    ctx.fill();

    //eye
    ctx.fillStyle="white";
    ctx.beginPath();
    ctx.arc(x+bodySize*10*fishOrientation,y-bodySize*5,5,0,2*Math.PI);
    ctx.fill();

    ctx.fillStyle = eyeColor;
    ctx.beginPath();
    ctx.arc(x+bodySize*10*fishOrientation,y-bodySize*5,3,0,2*Math.PI);
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(x+bodySize*10*fishOrientation,y-bodySize*5,2,0,2*Math.PI);
    ctx.fill();
}

//Draws a specific fish at random position and orientation or
//draws a random fish if none is specified does not create new fish in list
function drawFishRNG(fish){

    const x=Math.floor(Math.random()*501+50);
    const y=Math.floor(Math.random()*301+25);
    const fishOrientation=Math.floor((Math.random()*2))*2-1;

    if (fish===undefined){
        const bodyRed=Math.floor(Math.random()*16)*17;
        const bodyGreen=Math.floor(Math.random()*16)*17;
        const bodyBlue=Math.floor(Math.random()*16)*17;
        const bodyColor=`rgb(${bodyRed},${bodyGreen},${bodyBlue})`;
    
        const tailRed=Math.floor(Math.random()*16)*17;
        const tailGreen=Math.floor(Math.random()*16)*17;
        const tailBlue=Math.floor(Math.random()*16)*17;
        const tailColor=`rgb(${tailRed},${tailGreen},${tailBlue})`;
    
        const eyeRed=Math.floor(Math.random()*16)*17;
        const eyeGreen=Math.floor(Math.random()*16)*17;
        const eyeBlue=Math.floor(Math.random()*16)*17;
        const eyeColor=`rgb(${eyeRed},${eyeGreen},${eyeBlue})`;
    
        const bodySize=Math.floor(Math.random()*3+1);
        const tailSize=Math.floor(Math.random()*3+1);

        drawFish(x,y,bodyColor,tailColor,eyeColor,bodySize,tailSize,fishOrientation);
    } else {
        drawFish(x,y,...fish.slice(0,5),fishOrientation);
    }; 
}

//Creates a fish and adds to list
function createFish(bodyColor, tailColor, eyeColor, bodySize, tailSize, speed){
    fishes[fishIndex]=[ bodyColor, tailColor, eyeColor, bodySize, tailSize, speed];
    fishIndex+=1;
}

//Creates a random fish and ads to list
function createFishRNG(){

    const bodyRed=Math.floor(Math.random()*16)*17;
    const bodyGreen=Math.floor(Math.random()*16)*17;
    const bodyBlue=Math.floor(Math.random()*16)*17;
    const bodyColor=`rgb(${bodyRed},${bodyGreen},${bodyBlue})`;

    const tailRed=Math.floor(Math.random()*16)*17;
    const tailGreen=Math.floor(Math.random()*16)*17;
    const tailBlue=Math.floor(Math.random()*16)*17;
    const tailColor=`rgb(${tailRed},${tailGreen},${tailBlue})`;

    const eyeRed=Math.floor(Math.random()*16)*17;
    const eyeGreen=Math.floor(Math.random()*16)*17;
    const eyeBlue=Math.floor(Math.random()*16)*17;
    const eyeColor=`rgb(${eyeRed},${eyeGreen},${eyeBlue})`;

    const bodySize=Math.floor(Math.random()*3+1);
    const tailSize=Math.floor(Math.random()*3+1);

    const colorBonus=racism(...getRGB(bodyColor))+racism(...getRGB(tailColor))+racism(...getRGB(eyeColor));
    const speed=(3+tailSize-bodySize)*colorBonus;

    createFish(bodyColor, tailColor, eyeColor, bodySize, tailSize, speed);
};

//Creates a random position, orientation, and buoyancy for a fish
function putFishRNG(fish, id){
    const x=Math.floor(Math.random()*501+50);
    const y=Math.floor(Math.random()*301+25);
    const fishOrientation=Math.floor((Math.random()*2))*2-1;
    const bouyancy=Math.floor(Math.random()*6-2);
    fishXYOB[id]=[x,y,...fish.slice(0,5),fishOrientation,bouyancy];
};

//returns an array from a color
function getRGB(color){
    return color.match(/\d+/g).map(Number);
}

//returns a color purity value
function racism(r,g,b){
    const highest = Math.max(r, g, b);
    const total = r + g + b;
    return (highest - (total-highest)/2)/255;
};

//Changes a specified fish's position based on it's speed
function moveFish(fishID){
    fishXYOB[fishID][0]+=fishXYOB[fishID][7]*fishes[fishID][5];
    fishXYOB[fishID][1]-=1*fishXYOB[fishID][8]/fishXYOB[fishID][5];
}

//Clears canvas
function cls(){
    ctx.clearRect(0, 0, c.width, c.height);
};

//Draws all fish in the list
function drawFishAll(){
    for (const fish of fishXYOB) {
        drawFish(...fish);
    };
};

//Changes all fish's positions
function moveFishAll(){
    for(let i = 0; i < fishXYOB.length; i++){
        moveFish(i);
    };
};

//Creates the animation
function animateFishAll(){
    moveFishAll();
    cls();
    drawFishAll();
    collision();
    requestAnimationFrame(animateFishAll);
    maybeFloatAll(frame);
    frame++;
};

//flips the fish's y direction
function flipFishY(id){
    fishXYOB[id][8]*=-1;
};

//flips the fish's x direction
function flipFishX(id){
    fishXYOB[id][7]=-1*fishXYOB[id][7];
};

//flips direction of any fish too close to the edge
function collision(){
    for(let i = 0; i < fishXYOB.length; i++){
        if (fishXYOB[i][0]<=fishXYOB[i][5]*25){
            flipFishX(i);
        } else if (fishXYOB[i][0]>=c.width-fishXYOB[i][5]*25){
            flipFishX(i);
        };
        if (fishXYOB[i][1]<=fishXYOB[i][5]*10){
            flipFishY(i);
        } else if (fishXYOB[i][1]>=c.height-fishXYOB[i][5]*10) {
            flipFishY(i);
        };
    };
};

//randomly changes y speed of all fish
function maybeFloatAll(frame){
    for(let i = 0; i < fishXYOB.length; i++){
        maybeFloat(i,frame);
    };
};

//randomly changes a fish's speed
function maybeFloat(id,frame){
    if (frame%60==0){
        var floatYes=0
        if (Math.random()>0.9){
            floatYes=Math.floor((Math.random()*2))*2-1;   
        };
        fishXYOB[id][8] = Math.max(-3, Math.min(3, (fishXYOB[id][8]+floatYes)));
    } ;
};


function track(id, x=mouseX, y=mouseY){
    if ((fishXYOB[id][0] > x && fishXYOB[id][7]==1) || (fishXYOB[id][0] < x && fishXYOB[id][7]==-1)){
        flipFishX(id);
    };
    if ((fishXYOB[id][1] < y && fishXYOB[id][8]>=0) || (fishXYOB[id][1] >= y && fishXYOB[id][8]<=0)){
        flipFishY(id);
    };
};

function trackAll(x=mouseX,y=mouseY){
    for(let i = 0; i < fishXYOB.length; i++){
        track(i,x,y);
    };
}

createFishRNG();
createFishRNG();
createFishRNG();
createFishRNG();
createFishRNG();

for(let i = 0; i < fishes.length; i++){
    putFishRNG(fishes[i], i);
};

animateFishAll();

document.getElementById("normalFish").addEventListener("click", () => trackAll());
