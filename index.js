const openMicrowave = new Audio("sounds/openMicrowave.wav");
var fridgeState = [0,0];

function microwaveOpen(){
	document.getElementById("microwave").src="images/microwaveOpen.png"
	document.getElementById("microwave").title="This is an open microwave."
	document.getElementById("microwave").alt="This is an open microwave."
	document.getElementById("microwave").id="microwaveOpen"
	document.getElementById("microwaveButton").onclick=microwaveClose
};
function microwaveClose(){
	document.getElementById("microwaveOpen").src="images/microwave.png"
	document.getElementById("microwaveOpen").title="This is a microwave."
	document.getElementById("microwaveOpen").alt="This is a microwave."
	document.getElementById("microwaveOpen").id="microwave"
	document.getElementById("microwaveButton").onclick=microwaveOpen
};

function playSound(sound){
	sound.currentTime=0;
	sound.play();
};

function doFridge(event, fridgeState){
	const rect = document.getElementById("fridgeButton").getBoundingClientRect();
    const y = (event.clientY - rect.top) / rect.height;
	if(y<0.30){
		fridgeState[0] = 1 - fridgeState[0];
	} else {
		fridgeState[1] = 1 - fridgeState[1];
	};
	if (fridgeState.join("")=="00"){
		fridgePic="images/fridge.png";
	} else if (fridgeState.join("")=="10"){
		fridgePic="images/fridgeOpenTop.png";
	} else if (fridgeState.join("")=="11"){
		fridgePic="images/fridgeOpenBoth.png";
	} else if (fridgeState.join("")=="01"){
		fridgePic="images/fridgeOpenBottom.png";
	};
	document.getElementById("fridge").src=fridgePic;
};

document.addEventListener("DOMContentLoaded", function() {
	document.getElementById("microwaveButton").addEventListener("click",function(){playSound(openMicrowave);});
	document.getElementById("fridgeButton").addEventListener("click",function(){playSound(openMicrowave);});
});
