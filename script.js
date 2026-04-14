/* Typing Animation */

let text =
"🛡 XSS Attack & Defense Lab";

let index = 0;
let attackCount = 0;
function typeText() {

if(index < text.length){

document.getElementById(
"typingText"
).innerHTML += text.charAt(index);

index++;

setTimeout(typeText, 80);

}

}

typeText();



/* Terminal Messages */

let terminalLines = [

"Loading Firewall...",
"Checking Vulnerabilities...",
"Monitoring User Input...",
"System Ready ✔"

];

let lineIndex = 0;

function showTerminal() {

if(lineIndex < terminalLines.length){

document.getElementById(
"terminalText"
).innerHTML +=
"<br>" +
terminalLines[lineIndex];

lineIndex++;

setTimeout(showTerminal, 1000);

}

}

showTerminal();
/* Reflected XSS */

function showAttack() {

let input =
document.getElementById("attackInput").value;

document.getElementById(
"attackOutput"
).innerHTML = input;

}
/* Secure XSS */

function showSecure() {

let input =
document.getElementById("secureInput");

let output =
document.getElementById("secureOutput");

if(input && output){

let safeText =
input.value
.replace(/</g,"&lt;")
.replace(/>/g,"&gt;");

output.innerHTML = safeText;

}

}


/* Stored XSS Function */

function saveComment() {

let input =
document.getElementById("storageInput");

let output =
document.getElementById("storageOutput");

let warning =
document.getElementById("warningMessage");

/* Increase counter */

attackCount++;

document.getElementById(
"attackCount"
).innerText = attackCount;

/* Create comment */

let div =
document.createElement("div");

div.innerHTML = input.value;

output.appendChild(div);

/* Detect script */

if(input.value.includes("<script>")){

warning.innerHTML =
"🚨 Warning: Possible XSS Attack Detected!";

warning.style.color = "red";

}
else{

warning.innerHTML = "";

}

/* Clear input */

input.value = "";

}






