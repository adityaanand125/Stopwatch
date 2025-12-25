let timerdisplay = document.querySelector('.time-display');
let buttons = document.querySelectorAll('.btn');

let start = buttons[0];
let stop = buttons[1];
let reset = buttons[2];

let msec = 0;
let secs = 0;
let mins = 0;

let timerId = null;

start.addEventListener('click', function () {
    if (timerId !== null) {
        clearInterval(timerId);
    }
    timerId = setInterval(startTimer, 10);
});

stop.addEventListener('click', function () {
    clearInterval(timerId);
});

reset.addEventListener('click', function () {
    clearInterval(timerId);
    msec = secs = mins = 0;
    timerdisplay.innerHTML = '00 : 00 : 00';
});

function startTimer() {
    msec++;

    if (msec === 100) {
        msec = 0;
        secs++;

        if (secs === 60) {
            secs = 0;
            mins++;
        }
    }

    let msecString = msec < 10 ? `0${msec}` : msec;
    let secsString = secs < 10 ? `0${secs}` : secs;
    let minsString = mins < 10 ? `0${mins}` : mins;

    timerdisplay.innerHTML = `${minsString} : ${secsString} : ${msecString}`;
}
