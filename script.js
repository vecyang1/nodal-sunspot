document.addEventListener('DOMContentLoaded', () => {
    // --- State & Elements ---
    const dateInput = document.getElementById('birthdate');
    const calculateBtn = document.getElementById('calculate-btn');
    const dashboard = document.getElementById('dashboard');
    const loadingOverlay = document.getElementById('loading-overlay');

    // Tab Elements
    const tabs = document.querySelectorAll('.tab-btn');
    const sections = document.querySelectorAll('.tab-content');

    // Set Max Date & Default Value (for demo purposes)
    const todayStr = new Date().toISOString().split('T')[0];
    dateInput.max = todayStr;

    // Auto-load a generic date for first impression or user local cache could act here
    // dateInput.value = '2000-01-01'; // Optional preset

    // --- Tab Switching Logic ---
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            tab.classList.add('active');
            document.getElementById(tab.dataset.tab).classList.add('active');
        });
    });

    // --- Core Logic ---
    calculateBtn.addEventListener('click', () => {
        const val = dateInput.value;
        if (!val) return shakeInput();

        const birthDate = new Date(val);

        // Show Loading (Fake processing effect)
        loadingOverlay.classList.remove('hidden');
        dashboard.classList.add('hidden');

        setTimeout(() => {
            loadingOverlay.classList.add('hidden');
            dashboard.classList.remove('hidden');
            updateDashboard(birthDate);
        }, 800);
    });

    function shakeInput() {
        const input = document.querySelector('.user-input-compact');
        input.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(-5px)' },
            { transform: 'translateX(5px)' },
            { transform: 'translateX(0)' }
        ], { duration: 300 });
    }

    function updateDashboard(birthDate) {
        const today = new Date();

        // 1. Overview Calculations
        const diffStats = calculateTimeDiff(birthDate, today);
        animateValue('years', diffStats.years);
        animateValue('months', diffStats.months);
        animateValue('weeks', diffStats.totalWeeks);
        animateValue('days', diffStats.days);

        // Update Progress Ring (Seconds logic visual)
        updateProgressRing(); // Just a visual startup animation

        // Zodiac & Gen
        document.getElementById('zodiac-sign').innerText = getZodiac(birthDate);
        document.getElementById('generation-name').innerText = getGeneration(birthDate.getFullYear());

        // 2. Biological Stats
        const totalMinutes = diffStats.totalDays * 24 * 60;
        const totalHours = diffStats.totalDays * 24;

        updateBio('heartbeats', totalMinutes * 80); // 80 bpm
        updateBio('breaths', totalMinutes * 16); // 16 rpm
        updateBio('sleep-years', (totalHours / 3 / 24 / 365).toFixed(1) + " Years");
        updateBio('meals', diffStats.totalDays * 3);

        // 3. Galactic Age
        const earthYears = diffStats.totalDays / 365.25;
        animateFloat('age-mercury', earthYears / 0.24);
        animateFloat('age-venus', earthYears / 0.62);
        animateFloat('age-mars', earthYears / 1.88);
        animateFloat('age-jupiter', earthYears / 11.86);

        // 4. Milestones
        updateMilestones(birthDate, today, diffStats.totalDays);
    }

    // --- Calculators ---
    function calculateTimeDiff(start, end) {
        let years = end.getFullYear() - start.getFullYear();
        let months = end.getMonth() - start.getMonth();
        let days = end.getDate() - start.getDate();

        if (days < 0) {
            months--;
            days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
        }
        if (months < 0) {
            years--;
            months += 12;
        }

        const oneDay = 24 * 60 * 60 * 1000;
        const totalDays = Math.floor((end - start) / oneDay);
        const totalWeeks = Math.floor(totalDays / 7);

        return { years, months, days, totalDays, totalWeeks };
    }

    function getZodiac(date) {
        const day = date.getDate();
        const month = date.getMonth() + 1;

        // Simple simplified version
        if ((month == 1 && day <= 19) || (month == 12 && day >= 22)) return "Capricorn";
        if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Aquarius";
        if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) return "Pisces";
        if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries";
        if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus";
        if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini";
        if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer";
        if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo";
        if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo";
        if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra";
        if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio";
        if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius";
        return "Unknown";
    }

    function getGeneration(year) {
        if (year >= 2013) return "Gen Alpha";
        if (year >= 1997) return "Gen Z";
        if (year >= 1981) return "Millennial";
        if (year >= 1965) return "Gen X";
        if (year >= 1946) return "Boomer";
        return "Silent Gen";
    }

    function updateBio(id, value) {
        const el = document.getElementById(id);
        if (typeof value === 'number') {
            el.innerText = value.toLocaleString();
        } else {
            el.innerText = value;
        }
    }

    function updateMilestones(birthDate, today, totalDaysAlive) {
        // Next Birthday
        let nextBday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
        if (today > nextBday) nextBday.setFullYear(today.getFullYear() + 1);

        const diff = nextBday - today;
        const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
        document.getElementById('next-bday-days').innerText = daysLeft;

        // Progress Bar (0 to 365)
        const percent = ((365 - daysLeft) / 365) * 100;
        document.getElementById('bday-progress').style.width = percent + '%';

        // 10k Days Milestones
        const list = document.getElementById('milestone-ul');
        list.innerHTML = '';

        // Generate milestones: 10k, 20k, 30k days
        for (let i = 1; i <= 4; i++) {
            const targetDays = i * 10000;
            const targetDate = new Date(birthDate.getTime() + (targetDays * 24 * 60 * 60 * 1000));
            const isPast = totalDaysAlive >= targetDays;

            const li = document.createElement('li');
            li.className = isPast ? 'milestone-item reached' : 'milestone-item';

            li.innerHTML = `
                <span>${targetDays.toLocaleString()} Days Earth-Time</span>
                <span class="m-date">${targetDate.toISOString().split('T')[0]}</span>
            `;
            list.appendChild(li);
        }
    }

    // --- Animation Helpers ---
    function animateValue(id, end) {
        const obj = document.getElementById(id);
        const duration = 1500;
        let startTimestamp = null;
        const start = 0;

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    function animateFloat(id, end) {
        const obj = document.getElementById(id);
        const duration = 1500;
        let startTimestamp = null;

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = (progress * end).toFixed(2);
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    function updateProgressRing() {
        const circle = document.getElementById('seconds-circle');
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;

        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;

        setTimeout(() => {
            // Fill completely as a "scanning" effect or proportional to year?
            // Let's just fill it 75% for aesthetic customized to "Loading complete"
            const offset = circumference - (0.85 * circumference);
            circle.style.strokeDashoffset = offset;
        }, 100);
    }
});
