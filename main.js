// Navigation bar
const toggleButton = document.querySelector('.toggle-button');
const navbar = document.querySelector('.navbar');

if (toggleButton && navbar) {
    toggleButton.addEventListener('click', (e) => {
        e.preventDefault(); 
        navbar.classList.toggle('active');
    });
}

// POMODORO TIMER  (HOME PAGE)

let timer;
let timeLeft = 25 * 60; 
let isRunning = false;

const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');

function updateDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    
    if (timeDisplay) {
        timeDisplay.textContent = `${minutes}:${seconds}`;
    }
}

if (startBtn && stopBtn && resetBtn) {
    startBtn.addEventListener('click', () => {
        if (isRunning) return; 
        isRunning = true;
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timer);
                isRunning = false;
                alert("Waad dhamaysaty wakhtigii wax abrashada iska naso");
                timeLeft = 25 * 60;
                updateDisplay();
            }
        }, 1000);
    });

    stopBtn.addEventListener('click', () => {
        clearInterval(timer);
        isRunning = false;
    });

    resetBtn.addEventListener('click', () => {
        clearInterval(timer);
        isRunning = false;
        timeLeft = 25 * 60;
        updateDisplay();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateDisplay(); 
    if (typeof loadDailyPriorities === "function") loadDailyPriorities();   
    if (typeof loadLatestNoteInsight === "function") loadLatestNoteInsight(); 
});