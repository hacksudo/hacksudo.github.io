const text = "Ethical Hacker | Bug Bounty Hunter | Security Researcher";

let i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();
