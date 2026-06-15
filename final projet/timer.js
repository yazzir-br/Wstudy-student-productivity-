const toggleButton = document.querySelector('.toggle-button');
const navbar = document.querySelector('.navbar');
toggleButton.addEventListener('click', (e) => {
e.preventDefault();
navbar.classList.toggle('active');
});
 
// POMODORO TIMER

const timeDisplay = document.querySelector('.Saacada');  

const studyBtn = document.querySelector('.Study');
const breakBtn = document.querySelector('.Break');

const startBtn = document.querySelectorAll('.timer-btn')[0];
const stopBtn = document.querySelectorAll('.timer-btn')[1];
const resetBtn = document.querySelectorAll('.timer-btn')[2];

let timer;
let isRunning = false;

let studyTime = 25 * 60; // 
let breakTime = 5 * 60; //

let currentTime = studyTime;
let currentMode = "study";

// DISPLAY TIME

function updateDisplay() {

    let minutes = Math.floor(currentTime / 60);
    let seconds = currentTime % 60;

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    timeDisplay.textContent = `${minutes}:${seconds}`;
}

updateDisplay();

// START TIMER

function startTimer() {

    if (isRunning) return;

    isRunning = true;

    timer = setInterval(() => {

        if (currentTime > 0) {

            currentTime--;
            updateDisplay();

        } else {

            clearInterval(timer);
            isRunning = false;

            alert(
                currentMode === "study"
                    ? "Study Time Finished "
                    : "Break Time Finished "
            );
        }

    }, 1000);
}

// STOP TIMER
function stopTimer() {
    clearInterval(timer);
    isRunning = false;
}

// RESET TIMER

function resetTimer() {

    clearInterval(timer);
    isRunning = false;

    if (currentMode === "study") {
        currentTime = studyTime;
    } else {
        currentTime = breakTime;
    }

    updateDisplay();
}
// STUDY MODE
studyBtn.addEventListener('click', () => {

    currentMode = "study";
    clearInterval(timer);
    isRunning = false;
    currentTime = studyTime; 
    updateDisplay();
    studyBtn.style.borderBottom = "2px solid #536DFE";
    breakBtn.style.borderBottom = "none";
});

// BREAK MODE
breakBtn.addEventListener('click', () => {
    currentMode = "break";
    clearInterval(timer);
    isRunning = false;
    currentTime = breakTime;
    updateDisplay();
    breakBtn.style.borderBottom = "2px solid #536DFE";
    studyBtn.style.borderBottom = "none";
});

// BUTTON EVENTS
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);