var c = document.getElementById("normalFishTank");
var ctx = c.getContext("2d");
var statctx=document.getElementById("displayFish").getContext("2d");
var churchctx=document.getElementById("church").getContext("2d");
var fishes = [];
var fishIndex=0;
var fishXYOB=[];
var frame=1;
var mouseX = 0;
var mouseY = 0;
var shownFishID=0;
var shownFishSpeed=0;
var currentShownFish=0;

//creates the mouseX and mouseY variables
c.addEventListener("mousemove", (event) => {
    const rect = c.getBoundingClientRect();
    mouseX = event.clientX - rect.left;
    mouseY = event.clientY - rect.top;
});

//Draws a fish from all parameters 
function drawFish(x,y,bodyColor, tailColor, eyeColor, bodySize, tailSize, fishOrientation=1, place=ctx){

    

    //body
    place.fillStyle=bodyColor;
    place.beginPath();
    place.ellipse(x,y,bodySize*25,bodySize*10,0,0,2*Math.PI);
    place.closePath();
    place.fill();

    //tail
    place.fillStyle=tailColor;
    place.beginPath();
    place.moveTo(x-bodySize*25*fishOrientation+10*fishOrientation,y);
    place.lineTo(x-bodySize*25*fishOrientation-tailSize*10*fishOrientation,y-tailSize*fishOrientation*10);
    place.lineTo(x-bodySize*25*fishOrientation-tailSize*10*fishOrientation,y+tailSize*fishOrientation*10);
    place.closePath();
    place.fill();

    //eye
    place.fillStyle="white";
    place.beginPath();
    place.arc(x+bodySize*10*fishOrientation,y-bodySize*5,5,0,2*Math.PI);
    place.fill();

    place.fillStyle = eyeColor;
    place.beginPath();
    place.arc(x+bodySize*10*fishOrientation,y-bodySize*5,3,0,2*Math.PI);
    place.fill();

    place.fillStyle = "black";
    place.beginPath();
    place.arc(x+bodySize*10*fishOrientation,y-bodySize*5,2,0,2*Math.PI);
    place.fill();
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
function createFish(bodyColor, tailColor, eyeColor, bodySize, tailSize){
    const colorBonus=racism(...getRGB(bodyColor))+racism(...getRGB(tailColor))+racism(...getRGB(eyeColor));
    const speed=(3+tailSize-bodySize)*colorBonus;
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
function putFishRNG(fish, id, context=ctx){
    const x=Math.floor(Math.random()*501+50);
    const y=Math.floor(Math.random()*301+25);
    const fishOrientation=Math.floor((Math.random()*2))*2-1;
    const bouyancy=Math.floor(Math.random()*6-2);
    fishXYOB[id]=[x,y,...fish.slice(0,5),fishOrientation,bouyancy,context];
};

//reates a random orientation and bouyancy for a fish
function putFish(fish, id, x,y,context=ctx){
    const fishOrientation=Math.floor((Math.random()*2))*2-1;
    const bouyancy=Math.floor(Math.random()*6-2);
    fishXYOB[id]=[x,y,...fish.slice(0,5),fishOrientation,bouyancy,context];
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
function cls(place=ctx){
    place.clearRect(0, 0, c.width, c.height);
};

//Draws all fish in the list
function drawFishAll(){
    for (const fish of fishXYOB) {
        drawFish(...fish.slice(0,8));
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

//Changes fish direction to move toward a specified point
function track(id, x=mouseX, y=mouseY){
    if ((fishXYOB[id][0] > x && fishXYOB[id][7]==1) || (fishXYOB[id][0] < x && fishXYOB[id][7]==-1)){
        flipFishX(id);
    };
    if ((fishXYOB[id][1] < y && fishXYOB[id][8]>=0) || (fishXYOB[id][1] >= y && fishXYOB[id][8]<=0)){
        flipFishY(id);
    };
};

//Runs the track function for every fish
function trackAll(x=mouseX,y=mouseY){
    for(let i = 0; i < fishXYOB.length; i++){
        track(i,x,y);
    };
}

//displays stats of a fish
function displayFishStats(id){
    drawFish(130,50,...fishes[id].slice(0,5),1,statctx);
    document.getElementById("displayFishID").innerHTML = id;
    document.getElementById("displayFishSpeed").innerHTML = fishes[id][5].toFixed(2);
}

//cycles fish displayed stat forward
function displayNextFishStats(){
    cls(statctx);
    currentShownFish++
    if (currentShownFish==fishes.length){currentShownFish=0};
    displayFishStats(currentShownFish);
}

//cycles fish displayed stat backward
function displayLastFishStats(){
    cls(statctx);
    if (currentShownFish==0){currentShownFish=fishes.length};
    currentShownFish--
    displayFishStats(currentShownFish);
}

//displays the two fish to be involved
function prospectiveWedding(bride, groom){
    cls(churchctx);
    drawFish(200-fishes[bride][3]*25-01,50,...fishes[bride].slice(0,5),1,churchctx);
    
    if (bride!=groom){
        drawHeart(200,30);
        drawFish(200+fishes[groom][3]*25+10,50,...fishes[groom].slice(0,5),-1,churchctx);
        //tux
        churchctx.fillStyle="black";
        churchctx.beginPath();
        churchctx.ellipse(200+fishes[groom][3]*25+10,50,fishes[groom][3]*25+2,fishes[groom][3]*10+2,0, 5, 2);
        churchctx.closePath();
        churchctx.fill();
    
        //tie
        const tiex=200+fishes[groom][3]*15+10;
        const tiey=50+fishes[groom][3]*9;
        const ties=2*fishes[groom][3];
        churchctx.fillStyle="red";
        churchctx.beginPath();
        churchctx.arc(tiex,tiey,ties,0,2*Math.PI);
        churchctx.closePath();
        churchctx.fill();
        churchctx.beginPath();
        churchctx.moveTo(tiex-2*ties,tiey-ties);
        churchctx.lineTo(tiex+2*ties,tiey+ties);
        churchctx.lineTo(tiex+2*ties,tiey-ties);
        churchctx.lineTo(tiex-2*ties,tiey+ties);
        churchctx.closePath();
        churchctx.fill();

        //hat
        const hatx=200+fishes[groom][3]*15+10;
        const haty=50-fishes[groom][3]*9;
        const hats=2*fishes[groom][3];
        churchctx.fillStyle="black";
        churchctx.beginPath();
        churchctx.ellipse(hatx,haty,hats*4,hats,-0.25,0,2*Math.PI);
        churchctx.closePath();
        churchctx.fill();
    }

    //veil
    const veilx=200-fishes[bride][3]*15;
    const veily=50-fishes[bride][3]*9;
    const veils=2*fishes[bride][3];
    const veillx=veilx-veils*3
    const veilly=veily-veils*0.9
    const veilrx=veilx+veils*3
    const veilry=veily+veils*0.9
    churchctx.fillStyle="white";
    churchctx.beginPath();
    churchctx.ellipse(veilx,veily,veils*4,veils,0.25,0,2*Math.PI);
    churchctx.closePath();
    churchctx.fill();

    churchctx.beginPath();
    churchctx.fillStyle="rgba(255,255,255,0.5)"
    churchctx.lineWidth=1;
    churchctx.moveTo(veillx-veils*10,veilly+veils*5);
    churchctx.lineTo(veillx,veilly);
    churchctx.lineTo(veilrx,veilry);
    churchctx.lineTo(veilrx+veils*2,veilry+veils*6);
    churchctx.fill();



};

//AI gave me a little heart  for my wedding:
function drawHeart(x,y,size=1,color="red",place=churchctx){
    place.fillStyle=color;
    place.beginPath();

    place.moveTo(x,y+10*size);

    place.bezierCurveTo(
        x-25*size,y-5*size,
        x-10*size,y-20*size,
        x,y-8*size
    );

    place.bezierCurveTo(
        x+10*size,y-20*size,
        x+25*size,y-5*size,
        x,y+10*size
    );

    place.closePath();
    place.fill();
}



function birth(bride, groom){

    if ((bride==groom || !fishes[bride] || !fishes[groom])){
        return;
    };

    const numberOfKids=fishes[bride][3]+fishes[groom][3];

    const dbBodyColor=[
        Math.round((getRGB(fishes[bride][0])[0]+getRGB(fishes[groom][0])[0])/34)*17,
        Math.round((getRGB(fishes[bride][0])[1]+getRGB(fishes[groom][0])[1])/34)*17,
        Math.round((getRGB(fishes[bride][0])[2]+getRGB(fishes[groom][0])[2])/34)*17];


    const dbTailColor=[
        Math.round((getRGB(fishes[bride][1])[0]+getRGB(fishes[groom][1])[0])/34)*17,
        Math.round((getRGB(fishes[bride][1])[1]+getRGB(fishes[groom][1])[1])/34)*17,
        Math.round((getRGB(fishes[bride][1])[2]+getRGB(fishes[groom][1])[2])/34)*17];
    
    const dbEyeColor=[
        Math.round((getRGB(fishes[bride][2])[0]+getRGB(fishes[groom][2])[0])/34)*17,
        Math.round((getRGB(fishes[bride][2])[1]+getRGB(fishes[groom][2])[1])/34)*17,
        Math.round((getRGB(fishes[bride][2])[2]+getRGB(fishes[groom][2])[2])/34)*17];
    
    const dbBodySize=Math.round((fishes[bride][3]+fishes[groom][3])/2);

    const dbTailSize=-Math.round((-fishes[bride][4]-fishes[groom][4])/2);




    for(let i = 0; i < numberOfKids; i++){
        var BodyColor=[];
        var TailColor=[];
        var EyeColor=[];

        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        BodyColor[0]=Math.max(0,Math.min(255,dbBodyColor[0]+17*mutatec));
        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        BodyColor[1]=Math.max(0,Math.min(255,dbBodyColor[1]+17*mutatec));
        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        BodyColor[2]=Math.max(0,Math.min(255,dbBodyColor[2]+17*mutatec));
        BodyColor = `rgb(${BodyColor.join(",")})`;

        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        TailColor[0]=Math.max(0,Math.min(255,dbTailColor[0]+17*mutatec));
        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        TailColor[1]=Math.max(0,Math.min(255,dbTailColor[1]+17*mutatec));
        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        TailColor[2]=Math.max(0,Math.min(255,dbTailColor[2]+17*mutatec));
        TailColor = `rgb(${TailColor.join(",")})`;

        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        EyeColor[0]=Math.max(0,Math.min(255,dbEyeColor[0]+17*mutatec));
        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        EyeColor[1]=Math.max(0,Math.min(255,dbEyeColor[1]+17*mutatec));
        var mutatecYN = Math.floor(Math.random()+0.2);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        EyeColor[2]=Math.max(0,Math.min(255,dbEyeColor[2]+17*mutatec));
        EyeColor = `rgb(${EyeColor.join(",")})`;

        var mutatecYN = Math.floor(Math.random()+0.05);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        var bodySize=Math.min(3,(Math.max(1,dbBodySize+mutatec)));

        var mutatecYN = Math.floor(Math.random()+0.05);
        var mutatecD = Math.floor((Math.random()*2))*2-1;
        var mutatec=mutatecYN*mutatecD;
        var tailSize=Math.min(3,(Math.max(1,dbTailSize+mutatec)));

        createFish(BodyColor, TailColor, EyeColor, bodySize, tailSize);
    };
    
    for(let i = fishIndex-numberOfKids; i < fishes.length; i++){
        putFish(fishes[i], i, fishXYOB[bride][0], fishXYOB[bride][1]);
    };
};



createFishRNG();
createFishRNG();
createFishRNG();
createFishRNG();
createFishRNG();

for(let i = 0; i < fishes.length; i++){
    putFishRNG(fishes[i], i);
};


displayFishStats(0);

animateFishAll();

prospectiveWedding(0,1);
document.getElementById("displayGroomID").addEventListener("input", () => prospectiveWedding(document.getElementById("displayBrideID").valueAsNumber,document.getElementById("displayGroomID").valueAsNumber));
document.getElementById("displayBrideID").addEventListener("input", () => prospectiveWedding(document.getElementById("displayBrideID").valueAsNumber,document.getElementById("displayGroomID").valueAsNumber));

document.getElementById("normalFishTank").addEventListener("click", () => trackAll());


