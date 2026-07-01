// Elements select karna
const themeToggle = document.getElementById('theme-toggle');
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');

let timer;
let timeLeft = 25 * 60; // 25 minutes ko seconds mein convert kiya
let isRunning = false;

// 1. Dark Mode Functionality
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeToggle.textContent = 'Toggle Light Mode';
    } else {
        themeToggle.textContent = 'Toggle Dark Mode';
    }
});

// Timer ko screen par update karne ka function
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    // Agay 0 lagane ke liye taake 09:05 jaisa dikhe
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// 2. Start Timer Functionality
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timer);
                alert("Time's up! Take a short break.");
                timeLeft = 25 * 60;
                isRunning = false;
                updateDisplay();
            }
        }, 1000); // Har 1 second baad chalega
    }
});

// 3. Pause Timer Functionality
pauseBtn.addEventListener('click', () => {
    clearInterval(timer);
    isRunning = false;
});
// 4. Pricing Calculator Functionality
const hoursSlider = document.getElementById('hours-slider');
const hoursDisplay = document.getElementById('hours-display');
const totalPrice = document.getElementById('total-price');

const HOURLY_RATE = 20; // $20 per hour rate rakha hai

hoursSlider.addEventListener('input', (e) => {
    const hours = e.target.value;
    hoursDisplay.textContent = hours;
    totalPrice.textContent = hours * HOURLY_RATE;
});