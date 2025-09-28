let timer = document.querySelector("h1");
document.body.appendChild(timer);

let minutes = 0;
let secs = 0;

setInterval(() => {
    secs++;

    if (secs === 60) {
        secs = 0;
        minutes++;
    }

    timer.innerText = minutes + ":" + secs;
}, 1000);