var c = document.getElementById("normalFish");
var ctx = c.getContext("2d");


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

drawFish(200, 200, "rgb(255,0,0)", "yellow", "blue", 1, 1, -1);

function drawFishRNG(){
    x=Math.floor(Math.random()*501+50);
    y=Math.floor(Math.random()*301+25);

    bodyRed=Math.floor(Math.random()*16)*17;
    bodyGreen=Math.floor(Math.random()*16)*17;
    bodyBlue=Math.floor(Math.random()*16)*17;
    bodyColor=`rgb(${bodyRed},${bodyGreen},${bodyBlue})`;

    tailRed=Math.floor(Math.random()*16)*17;
    tailGreen=Math.floor(Math.random()*16)*17;
    tailBlue=Math.floor(Math.random()*16)*17;
    tailColor=`rgb(${tailRed},${tailGreen},${tailBlue})`;

    eyeRed=Math.floor(Math.random()*16)*17;
    eyeGreen=Math.floor(Math.random()*16)*17;
    eyeBlue=Math.floor(Math.random()*16)*17;
    eyeColor=`rgb(${eyeRed},${eyeGreen},${eyeBlue})`;

    bodySize=Math.floor(Math.random()*3+1);
    tailSize=Math.floor(Math.random()*3+1);

    fishOrientation=Math.floor((Math.random()*2))*2-1;
    
    drawFish(x,y,bodyColor,tailColor,eyeColor,bodySize,tailSize,fishOrientation);
}

drawFishRNG();

drawFishRNG();

drawFishRNG();

drawFishRNG();

document.getElementById("normalFish").addEventListener("click", drawFishRNG);