let seconds = 0;
let timer = null;
let lapCount = 0;

function startTimer() {
    if (timer !== null) return;

    timer = setInterval(function() {
        seconds++;
        document.getElementById("display").innerText = formatTime(seconds);
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

function resetTimer() {
    pauseTimer();
    seconds = 0;
    lapCount = 0;
    document.getElementById("laps").innerHTML = "";
     document.getElementById("display").innerText = "00:00:00";
}

function lap() {
    if (timer === null) return;

    lapCount++;
    const li = document.createElement("li");
    li.innerText = "Lap " + lapCount + " : " + formatTime(seconds);
    document.getElementById("laps").appendChild(li);
}

function formatTime(sec) {
    let hrs = Math.floor(sec / 3600);
    let mins = Math.floor((sec % 3600) / 60);
    let secs = sec % 60;

    return (
        String(hrs).padStart(2, "0") + ":" +
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0")
    );
}