// ============================
// EGAMES OS
// ============================

const bootLines = [
    "Initializing kernel...",
    "Loading memory...",
    "Starting graphics engine...",
    "Mounting filesystem...",
    "Scanning local storage...",
    "Loading terminal...",
    "Loading explorer...",
    "Loading system monitor...",
    "Connecting...",
    "System Ready."
];

const bootText = document.getElementById("boot-text");
const bootScreen = document.getElementById("boot-screen");
const desktop = document.getElementById("desktop");

let bootIndex = 0;

// ============================
// BOOT
// ============================

function boot(){

    if(bootIndex < bootLines.length){

        bootText.innerHTML += bootLines[bootIndex] + "<br>";

        bootIndex++;

        setTimeout(boot,350);

    }

    else{

        setTimeout(()=>{

            bootScreen.style.display="none";

            desktop.style.display="block";

            startTerminal();

            startLogs();

        },1000);

    }

}

boot();

// ============================
// CLOCK
// ============================

function updateClock(){

    const d = new Date();

    document.getElementById("clock").innerHTML =
        d.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();

// ============================
// TERMINAL
// ============================

const terminal = document.getElementById("terminal-output");

const terminalLines=[

"[ OK ] Terminal Online",

"[ OK ] Explorer Mounted",

"[ OK ] Graphics Ready",

"[ INFO ] Monitoring System",

"[ INFO ] Watching Processes",

"[ NET ] localhost Connected",

"[ SYS ] Idle",

"[ CPU ] Stable",

"[ RAM ] Normal",

"[ DISK ] Healthy"

];

let terminalIndex=0;

function startTerminal(){

    setInterval(()=>{

        terminal.innerHTML +=

        terminalLines[
            Math.floor(
                Math.random()*terminalLines.length
            )
        ]+"<br>";

        terminal.scrollTop=terminal.scrollHeight;

    },1200);

}

// ============================
// SYSTEM LOGS
// ============================

const logs=document.getElementById("log-output");

const logMessages=[

"Filesystem mounted",

"Cache refreshed",

"GPU synchronized",

"Network packet received",

"Temperature nominal",

"Memory optimized",

"Background task completed",

"Explorer refreshed",

"Clock synchronized",

"Ping successful"

];

function startLogs(){

    setInterval(()=>{

        logs.innerHTML+=

        "["+

        new Date().toLocaleTimeString()

        +"] "

        +

        logMessages[

            Math.floor(Math.random()*logMessages.length)

        ]

        +

        "<br>";

        logs.scrollTop=logs.scrollHeight;

    },1700);

}

// ============================
// CPU BAR
// ============================

function animateBar(selector){

    const bar=document.querySelector(selector);

    setInterval(()=>{

        const value=

        Math.floor(

            Math.random()*60

        )+20;

        bar.style.width=value+"%";

    },900);

}

animateBar(".cpu");

animateBar(".ram");

animateBar(".disk");

// ============================
// GAME CLICK
// ============================

document.querySelectorAll(".game").forEach(game=>{

    game.onclick=()=>{

        alert("Launching "+game.innerText);

    }

});

// ============================
// COMMANDS
// ============================

document.addEventListener("keydown",e=>{

    if(e.key==="F1"){

        terminal.innerHTML+="<br>> help<br>";

        terminal.innerHTML+=
        "Commands:<br>";

        terminal.innerHTML+=
        "help<br>";

        terminal.innerHTML+=
        "clear<br>";

        terminal.innerHTML+=
        "about<br>";

        terminal.innerHTML+=
        "games<br>";

    }

    if(e.key==="F2"){

        terminal.innerHTML="";

    }

});
