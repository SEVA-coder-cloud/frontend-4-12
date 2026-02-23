class CountdownTimer {
    constructor({
        selector,
        targetDate
    }) {
        this.selector = selector;
        this.targetDate = targetDate instanceof Date ?
            targetDate :
            new Date(targetDate);

        this.timerElement = document.querySelector(this.selector);
        if (!this.timerElement) {
            console.error(`CountdownTimer: елемент з селектором "${this.selector}" не знайдено`);
            return;
        }

        this.daysElement = this.timerElement.querySelector('[data-value="days"]');
        this.hoursElement = this.timerElement.querySelector('[data-value="hours"]');
        this.minsElement = this.timerElement.querySelector('[data-value="mins"]');
        this.secsElement = this.timerElement.querySelector('[data-value="secs"]');

        if (!this.daysElement || !this.hoursElement || !this.minsElement || !this.secsElement) {
            console.error(`CountdownTimer: не всі .value елементи знайдено в ${this.selector}`);
            return;
        }

        this.intervalId = null;
        this.start();
    }

    start() {
        this.update(); 
        this.intervalId = setInterval(() => this.update(), 1000);
    }

    update() {
        const now = Date.now();
        let delta = this.targetDate.getTime() - now;

        if (delta <= 0) {
            this.setValues(0, 0, 0, 0);
            this.stop();
            return;
        }

        const days = Math.floor(delta / (1000 * 60 * 60 * 24));
        const hours = Math.floor((delta % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((delta % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((delta % (1000 * 60)) / 1000);

        this.setValues(days, hours, mins, secs);
    }

    setValues(days, hours, mins, secs) {
        this.daysElement.textContent = String(days).padStart(2, '0');
        this.hoursElement.textContent = String(hours).padStart(2, '0');
        this.minsElement.textContent = String(mins).padStart(2, '0');
        this.secsElement.textContent = String(secs).padStart(2, '0');
    }

    stop() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}


new CountdownTimer({
    selector: '#timer-1',
    targetDate: new Date('Jul 17, 2019')
});


new CountdownTimer({
    selector: '#timer-2',
    targetDate: new Date('2027-01-01T00:00:00')
});

