// NovaTimer Logic - Precision Temporal Tracking
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const elements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds'),
        eventTitle: document.getElementById('event-title'),
        progressBar: document.getElementById('progress-bar'),
        timerForm: document.getElementById('timer-form'),
        eventInput: document.getElementById('event-input'),
        dateInput: document.getElementById('date-input'),
        timeInput: document.getElementById('time-input'),
        resetBtn: document.getElementById('reset-btn'),
        startBtn: document.getElementById('start-btn'),
        timerSection: document.getElementById('timer-display'),
        controlsSection: document.getElementById('controls')
    };

    let countdownInterval;
    let targetData = JSON.parse(localStorage.getItem('novaTimerData'));

    // Initialize App
    const init = () => {
        // Set min date to today
        const today = new Date().toISOString().split('T')[0];
        elements.dateInput.setAttribute('min', today);

        if (targetData) {
            renderActiveTimer();
        }
    };

    const renderActiveTimer = () => {
        const targetDate = new Date(targetData.targetDate).getTime();
        const createdDate = new Date(targetData.createdDate).getTime();
        
        // Hide form, show reset
        elements.timerForm.classList.add('hidden');
        elements.resetBtn.classList.remove('hidden');
        elements.eventTitle.textContent = targetData.title;

        // Clear existing interval
        if (countdownInterval) clearInterval(countdownInterval);

        // Start countdown
        updateTimer(targetDate, createdDate);
        countdownInterval = setInterval(() => {
            updateTimer(targetDate, createdDate);
        }, 1000);
    };

    const updateTimer = (target, created) => {
        const now = new Date().getTime();
        const distance = target - now;

        if (distance < 0) {
            clearInterval(countdownInterval);
            elements.days.textContent = '00';
            elements.hours.textContent = '00';
            elements.minutes.textContent = '00';
            elements.seconds.textContent = '00';
            elements.eventTitle.textContent = 'SEQUENCE COMPLETE';
            elements.progressBar.style.width = '100%';
            return;
        }

        // Time calculations
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);

        // Update DOM
        elements.days.textContent = d.toString().padStart(2, '0');
        elements.hours.textContent = h.toString().padStart(2, '0');
        elements.minutes.textContent = m.toString().padStart(2, '0');
        elements.seconds.textContent = s.toString().padStart(2, '0');

        // Progress calculation
        const totalDuration = target - created;
        const elapsed = now - created;
        const progress = Math.min((elapsed / totalDuration) * 100, 100);
        elements.progressBar.style.width = `${progress}%`;
    };

    // Form Event
    elements.timerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = elements.eventInput.value;
        const date = elements.dateInput.value;
        const time = elements.timeInput.value;
        const targetDateStr = `${date}T${time}`;
        const targetDate = new Date(targetDateStr).getTime();
        const now = new Date().getTime();

        if (targetDate <= now) {
            alert('Please select a point in the future.');
            return;
        }

        targetData = {
            title,
            targetDate: targetDateStr,
            createdDate: new Date().toISOString()
        };

        localStorage.setItem('novaTimerData', JSON.stringify(targetData));
        renderActiveTimer();
    });

    // Reset Event
    elements.resetBtn.addEventListener('click', () => {
        localStorage.removeItem('novaTimerData');
        targetData = null;
        clearInterval(countdownInterval);
        
        // Reset UI
        elements.timerForm.reset();
        elements.timerForm.classList.remove('hidden');
        elements.resetBtn.classList.add('hidden');
        elements.eventTitle.textContent = 'Final Countdown';
        elements.days.textContent = '00';
        elements.hours.textContent = '00';
        elements.minutes.textContent = '00';
        elements.seconds.textContent = '00';
        elements.progressBar.style.width = '0%';
    });

    init();
});
