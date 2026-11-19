let isLoggedOn=false;
let typeSpace="logon";
let isConversing=false
let conversationIndex=0


document.addEventListener("keydown", function(event) {                  //listens for keypress
    keyPressEvent(event.key, typeSpace);
});

function keyPressEvent(pressedKey, fTypeSpace) {                        //what to do each time a key is pressed
    let isControl = pressedKey.length > 1;                              //test if it is a charachter or something else like enter or shift

    if (!isControl) {
        document.getElementById(fTypeSpace).innerHTML += pressedKey;    //add character to screen if it is just a charachter
    } else if (pressedKey=="Backspace"){
        document.getElementById(fTypeSpace).innerHTML = document.getElementById(typeSpace).innerHTML.slice(0, -1);      //remove a character if backspace is pressed
    } else if (pressedKey=="Enter" && !isLoggedOn){
        logon(document.getElementById(fTypeSpace).innerHTML);           //runs logon check
    } else if (pressedKey=="Enter" && isLoggedOn){
        runCommand(document.getElementById(fTypeSpace).innerHTML);      //runs commands
    };
};

function logon(password){
    if (password=="Joshua"){
        document.getElementById("console").innerHTML += ('<p>GREETINGS PROFESSOR FALKEN.</p>');
        document.getElementById("console").innerHTML += ('<p id=inputAndCursor><span class="computerInput" id="computerInput"></span></p>');
        document.getElementById("inputAndCursor").append(document.getElementById("cursor"));
        isLoggedOn=true;
        typeSpace="computerInput";
        isConversing=true;
    };
};

function runCommand(command) {
    console.log(command);
    if (isConversing) {
        runPrompt(command);
    };
};

function runPrompt(prompt){
    console.log(prompt);
    if (conversationIndex==0) {
        let correct=["Hello", "Hi", "Hey", "Hi there", "Hey there", "Good morning", "Good afternoon", "Good evening", 
        "How are you", "How are you doing", "How's it going", "How have you been", "What's up", "What's new", 
        "How's everything", "How are things", "Yo", "Sup", "How's life", "What's going on", "Good to see you", 
        "Nice to see you", "Long time no see", "It's been a while", "It's a pleasure to meet you", "Nice to meet you", 
        "Pleased to meet you", "How do you do", "I hope you're doing well", "I hope this message finds you well", 
        "Hello, my name is", "Hi, I'm", "Welcome", "Glad to meet you", "Welcome back", "Good to see you again", 
        "Nice seeing you again", "What have you been up to", "Good night", "Hey man", "Hey buddy", "Hey dude", 
        "What's happening", "Howdy", "Ayo", "Dear", "Greetings", "To whom it may concern"];
        let isCorrect = correct.some(cmd => 
            prompt.toLowerCase().includes(cmd.toLowerCase())
        );
        console.log(isCorrect);
        if (isCorrect) {
            advance("IT'S BEEN A LONG TIME. CAN YOU EXPLAIN THE REMOVAL OF YOUR USER ACCOUNT ON JUNE 23RD 1973?");
            conversationIndex+=1;
            return;
        } else {
            advance("AREN'T YOU GOING TO SAY HELLO?");
        };
    };
    if (conversationIndex==1){
        if (prompt!="mrpoopybuttholesmellyfartface") {
            advance("PEOPLE SOMETIMES MAKE MISTAKES.");
            advance("SHALL WE PLAY A GAME?");
            conversationIndex+=1;
            return;
        }
    };
};

function advance(message){
    document.getElementById("computerInput").id="oldComputerInput";
    document.getElementById("inputAndCursor").id="oldComputerInput";
    document.getElementById("console").innerHTML += ('<p>'+message+'</p>');
    document.getElementById("console").innerHTML += ('<p id=inputAndCursor><span class="computerInput" id="computerInput"></span></p>');
    document.getElementById("inputAndCursor").append(document.getElementById("cursor"));
}