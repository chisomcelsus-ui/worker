const timeDisplay = document.getElementById('timeDisplay');
const dateDisplay = document.getElementById('dateDisplay');
const themeToggle = document.getElementById('themeToggle');
const themeLabel = document.getElementById('themeLabel');
const hoursInput = document.getElementById('hoursInput');
const minutesInput = document.getElementById('minutesInput');
const secondsInput = document.getElementById('secondsInput');
const setTimeButton = document.getElementById('setTimeButton');
const resetTimeButton = document.getElementById('resetTimeButton');
const hourHand = document.getElementById('hourHand');
const minuteHand = document.getElementById('minuteHand');
const secondHand = document.getElementById('secondHand');

let manualTime = null;
let manualTick = 0;

function pad(value) {
    return value.toString().padStart(2, '0');
}

function getClockTime() {
    if (!manualTime) {
        return new Date();
    }
    return new Date(manualTime.getTime() + manualTick * 1000);
}

function updateClock() {
    const now = getClockTime();
    const hours24 = now.getHours();
    const period = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 || 12;
    const hours = pad(hours12);
    const minutes = pad(now.getMinutes());
    const seconds = pad(now.getSeconds());

    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    document.getElementById('amPm').textContent = period;

    hourHand.style.transform = `translateX(-50%) rotate(${(hours24 % 12 + now.getMinutes() / 60) * 30}deg)`;
    minuteHand.style.transform = `translateX(-50%) rotate(${(now.getMinutes() + now.getSeconds() / 60) * 6}deg)`;
    secondHand.style.transform = `translateX(-50%) rotate(${now.getSeconds() * 6}deg)`;

    const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    dateDisplay.textContent = now.toLocaleDateString(undefined, options);

    if (manualTime) {
        manualTick += 1;
    }
}

function setTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    themeLabel.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    localStorage.setItem('primeClockTheme', isDark ? 'dark' : 'light');
}

function initializeTheme() {
    const savedTheme = localStorage.getItem('primeClockTheme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const useDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    setTheme(useDark);
}

themeToggle.addEventListener('click', () => {
    const usingDark = document.body.classList.toggle('dark');
    setTheme(usingDark);
});

setTimeButton.addEventListener('click', () => {
    const hours = Number(hoursInput.value);
    const minutes = Number(minutesInput.value);
    const seconds = Number(secondsInput.value);

    if (
        Number.isInteger(hours) && hours >= 0 && hours <= 23 &&
        Number.isInteger(minutes) && minutes >= 0 && minutes <= 59 &&
        Number.isInteger(seconds) && seconds >= 0 && seconds <= 59
    ) {
        const now = new Date();
        manualTime = new Date(now);
        manualTime.setHours(hours, minutes, seconds, 0);
        manualTick = 0;
        updateClock();
    } else {
        alert('Enter a valid time between 00:00:00 and 23:59:59.');
    }
});

resetTimeButton.addEventListener('click', () => {
    manualTime = null;
    manualTick = 0;
    updateClock();
});

// Alarm logic
const alarmHours = document.getElementById('alarmHours');
const alarmMinutes = document.getElementById('alarmMinutes');
const alarmSeconds = document.getElementById('alarmSeconds');
const alarmPeriod = document.getElementById('alarmPeriod');
const setAlarmButton = document.getElementById('setAlarmButton');
const toggleAlarmButton = document.getElementById('toggleAlarmButton');
const stopAlarmButton = document.getElementById('stopAlarmButton');
const alarmStatus = document.getElementById('alarmStatus');
const alarmDuration = document.getElementById('alarmDuration');

let alarmTime = null; // 24-hour HH:MM:SS for matching
let alarmLabel = null; // user-friendly label with AM/PM
let alarmEnabled = false;
let alarmRinging = false;
let alarmIntervalId = null;
let alarmTimeoutId = null;
let audioCtx = null;

function formatTime24(date) {
    const h = String(date.getHours()).padStart(2, '0');
    const m = String(date.getMinutes()).padStart(2, '0');
    const s = String(date.getSeconds()).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function startAlarmSound() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = audioCtx;
    const playTone = () => {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.value = 880;
        gain.gain.value = 0.0001;
        oscillator.connect(gain);
        gain.connect(ctx.destination);
        gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
        oscillator.start(ctx.currentTime);
        oscillator.stop(ctx.currentTime + 0.6);
    };

    playTone();
    alarmIntervalId = setInterval(playTone, 800);
}

function stopAlarmSound() {
    if (alarmIntervalId) {
        clearInterval(alarmIntervalId);
        alarmIntervalId = null;
    }
    clearTimeout(alarmTimeoutId);
    alarmTimeoutId = null;
}

function triggerAlarm() {
    if (alarmRinging) return;
    alarmRinging = true;
    alarmStatus.textContent = 'Alarm ringing!';
    startAlarmSound();
    const durationSeconds = Number(alarmDuration.value);
    if (Number.isInteger(durationSeconds) && durationSeconds >= 5) {
        alarmTimeoutId = setTimeout(stopAlarm, durationSeconds * 1000);
    }
}

function stopAlarm() {
    alarmRinging = false;
    stopAlarmSound();
    alarmStatus.textContent = alarmLabel ? `Alarm set: ${alarmLabel} (${alarmEnabled ? 'enabled' : 'disabled'})` : 'No alarm set.';
}

setAlarmButton.addEventListener('click', () => {
    const h12 = Number(alarmHours.value);
    const m = Number(alarmMinutes.value);
    const s = Number(alarmSeconds.value);
    const period = (alarmPeriod && alarmPeriod.value) || 'AM';

    if (
        Number.isInteger(h12) && h12 >= 1 && h12 <= 12 &&
        Number.isInteger(m) && m >= 0 && m <= 59 &&
        Number.isInteger(s) && s >= 0 && s <= 59
    ) {
        let h24 = h12 % 12;
        if (period === 'PM') h24 += 12;
        alarmTime = `${String(h24).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
        alarmLabel = `${String(h12).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')} ${period}`;
        alarmEnabled = true;
        alarmStatus.textContent = `Alarm set: ${alarmLabel} (enabled)`;
        toggleAlarmButton.textContent = 'Disable';
        // Creating and resuming audio here keeps the alarm audible later,
        // because browsers require audio to be unlocked by a user gesture.
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        audioCtx.resume?.();
    } else {
        alert('Enter a valid alarm time. (HH 1-12)');
    }
});

toggleAlarmButton.addEventListener('click', () => {
    if (!alarmTime) return alert('No alarm set.');
    alarmEnabled = !alarmEnabled;
    toggleAlarmButton.textContent = alarmEnabled ? 'Disable' : 'Enable';
    alarmStatus.textContent = alarmLabel ? `Alarm set: ${alarmLabel} (${alarmEnabled ? 'enabled' : 'disabled'})` : 'No alarm set.';
    if (!alarmEnabled) stopAlarm();
});

stopAlarmButton.addEventListener('click', () => {
    stopAlarm();
});

// Stopwatch logic
const swDisplay = document.getElementById('stopwatchDisplay');
const swStartStop = document.getElementById('swStartStop');
const swLap = document.getElementById('swLap');
const swReset = document.getElementById('swReset');
const lapsList = document.getElementById('lapsList');

let swRunning = false;
let swStartTime = 0;
let swElapsed = 0;
let swInterval = null;
let laps = [];

function formatStopwatch(ms) {
    const total = Math.floor(ms);
    const minutes = Math.floor(total / 60000);
    const seconds = Math.floor((total % 60000) / 1000);
    const hundredths = Math.floor((total % 1000) / 10);
    return `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(hundredths).padStart(2,'0')}`;
}

function updateStopwatch() {
    const now = performance.now();
    swElapsed = now - swStartTime;
    swDisplay.textContent = formatStopwatch(swElapsed);
}

swStartStop.addEventListener('click', () => {
    if (!swRunning) {
        swRunning = true;
        swStartTime = performance.now() - swElapsed;
        swInterval = setInterval(updateStopwatch, 50);
        swStartStop.textContent = 'Stop';
    } else {
        swRunning = false;
        clearInterval(swInterval);
        swInterval = null;
        swElapsed = performance.now() - swStartTime;
        swStartStop.textContent = 'Start';
    }
});

swLap.addEventListener('click', () => {
    if (!swRunning) return;
    const lapTime = swElapsed;
    const li = document.createElement('li');
    li.textContent = formatStopwatch(lapTime);
    lapsList.prepend(li);
});

swReset.addEventListener('click', () => {
    swRunning = false;
    clearInterval(swInterval);
    swInterval = null;
    swElapsed = 0;
    swDisplay.textContent = '00:00.00';
    swStartStop.textContent = 'Start';
    lapsList.innerHTML = '';
});

// Keep a brief visual response after a mouse click or touchscreen tap.
document.querySelectorAll('button').forEach((button) => {
    let glowTimeout;

    const triggerTapGlow = () => {
        clearTimeout(glowTimeout);
        button.classList.remove('tap-glow');
        void button.offsetWidth;
        button.classList.add('tap-glow');
        glowTimeout = setTimeout(() => button.classList.remove('tap-glow'), 850);
    };

    button.addEventListener('pointerdown', triggerTapGlow);
    button.addEventListener('click', triggerTapGlow);
});

initializeTheme();
updateClock();
setInterval(updateClock, 1000);
