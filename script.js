const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapList = document.getElementById('lapList');
const lapsContainer = document.getElementById('lapsContainer');
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const hoursCircle = document.getElementById('hours-circle');
const minutesCircle = document.getElementById('minutes-circle');
const secondsCircle = document.getElementById('seconds-circle');
const circumference = 2 * Math.PI * 52;

let count = 0;
let timer = null;
let lapCount = 0;
let isRunning = false;



startBtn.addEventListener("click", function () {
    
    if (isRunning) return;
    
    isRunning = true;
    timer = setInterval(() => {
        count++;
        updateClock();
    }, 1000);

    startBtn.setAttribute('disabled', '');
    stopBtn.removeAttribute('disabled');
    lapBtn.removeAttribute('disabled');
});

stopBtn.addEventListener("click", function() {
    clearInterval(timer);
    timer = null;
    isRunning = false;
    
    startBtn.removeAttribute('disabled');
    stopBtn.setAttribute('disabled', '');
    lapBtn.setAttribute('disabled', '');
});


lapBtn.addEventListener("click", function() {
    if (isRunning) {
        lapCount++;
        const currentTime = updateClock();

        const lapItem = document.createElement("div");
        lapItem.className = "lap-item";
        lapItem.innerHTML = `
            <span class="lap-number">Lap ${lapCount.toString().padStart(2, '0')}</span>
            <span class="lap-time">${currentTime}</span>
        `;

        lapList.insertBefore(lapItem, lapList.firstChild);
        lapsContainer.style.display = "block";
    }
});


resetBtn.addEventListener("click", function() {
    clearInterval(timer);
    timer = null;
    isRunning = false;
    count = 0;
    lapCount = 0;
    
    updateClock();
    lapList.innerHTML = '';
    lapsContainer.style.display = 'none';
    
    startBtn.removeAttribute('disabled');
    stopBtn.setAttribute('disabled', '');
    lapBtn.setAttribute('disabled', '');
});

function updateClock() {
    const hours = Math.floor(count / 3600);
    const minutes = Math.floor((count % 3600) / 60);
    const seconds = count % 60;

    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');

    hoursElement.textContent = formattedHours;
    minutesElement.textContent = formattedMinutes;
    seconds.textContent = formattedSeconds;

    updateCircleProgress(hoursCircle, hours, 24);
    updateCircleProgress(minutesCircle, minutes, 60);
    updateCircleProgress(secondsCircle, seconds, 60);
    
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}


function updateCircleProgress(circle, value, max) {
    const progress = (value / max) * circumference;
    circle.style.strokeDasharray = `${progress} ${circumference}`;
}


updateClock();