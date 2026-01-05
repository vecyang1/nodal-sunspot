const calculateBtn = document.getElementById('calculate-btn');
const dateInput = document.getElementById('birthdate');
const dashboard = document.getElementById('dashboard');

// Set max date to today
dateInput.max = new Date().toISOString().split('T')[0];

calculateBtn.addEventListener('click', () => {
    const value = dateInput.value;
    if (!value) {
        // Shake animation on error
        const card = document.querySelector('.input-card');
        card.style.transform = 'translateX(10px)';
        setTimeout(() => card.style.transform = 'translateX(-10px)', 100);
        setTimeout(() => card.style.transform = 'translateX(0)', 200);
        return;
    }

    processDate(new Date(value));
});

function processDate(birthDate) {
    const today = new Date();

    // 1. Calculate Chronological Age
    const age = calculatePreciseAge(birthDate, today);

    // 2. Calculate Next Birthday
    const nextBirthdayData = getNextBirthday(birthDate, today);

    // 3. Zodiac
    const zodiac = getZodiacSign(birthDate.getDate(), birthDate.getMonth() + 1);

    // 4. Day Born
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayBorn = days[birthDate.getDay()];

    // 5. Total Hours Lived
    const diffTime = Math.abs(today - birthDate);
    const totalHours = Math.floor(diffTime / (1000 * 60 * 60));

    // Update UI
    updateUI(age, nextBirthdayData, zodiac, dayBorn, totalHours);
}

function calculatePreciseAge(birthDate, today) {
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const daysInPrevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += daysInPrevMonth;
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    return { years, months, days };
}

function getNextBirthday(birthDate, today) {
    let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());

    if (today > nextBirthday) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const oneDay = 1000 * 60 * 60 * 24;
    const daysLeft = Math.ceil((nextBirthday.getTime() - today.getTime()) / oneDay);

    return daysLeft;
}

function getZodiacSign(day, month) {
    const signs = [
        { name: "Capricorn", end: 19, icon: "♑" },
        { name: "Aquarius", end: 18, icon: "♒" },
        { name: "Pisces", end: 20, icon: "♓" },
        { name: "Aries", end: 19, icon: "♈" },
        { name: "Taurus", end: 20, icon: "♉" },
        { name: "Gemini", end: 20, icon: "♊" },
        { name: "Cancer", end: 22, icon: "♋" },
        { name: "Leo", end: 22, icon: "♌" },
        { name: "Virgo", end: 22, icon: "♍" },
        { name: "Libra", end: 22, icon: "♎" },
        { name: "Scorpio", end: 21, icon: "♏" },
        { name: "Sagittarius", end: 21, icon: "♐" },
        { name: "Capricorn", end: 31, icon: "♑" }
    ];

    if (day > signs[month - 1].end) {
        return signs[month].name; // Actually this logic is slightly simpler if I just map dates
    } else {
        return signs[month - 1].name;
    }

    // Alternative reliable zodiac logic
    // Jan 20 - Feb 18: Aquarius
    // ...
    // Let's stick to a simpler reliable array map if possible, but the above is tricky with boundaries.
    // Let's do a robust Date check.

    // Easier Mapping:
    const zodiacTable = [
        { char: "♑", sign: "Capricorn", start: "01-01", end: "01-19" },
        { char: "♒", sign: "Aquarius", start: "01-20", end: "02-18" },
        { char: "♓", sign: "Pisces", start: "02-19", end: "03-20" },
        { char: "♈", sign: "Aries", start: "03-21", end: "04-19" },
        { char: "♉", sign: "Taurus", start: "04-20", end: "05-20" },
        { char: "♊", sign: "Gemini", start: "05-21", end: "06-20" },
        { char: "♋", sign: "Cancer", start: "06-21", end: "07-22" },
        { char: "♌", sign: "Leo", start: "07-23", end: "08-22" },
        { char: "♍", sign: "Virgo", start: "08-23", end: "09-22" },
        { char: "♎", sign: "Libra", start: "09-23", end: "10-22" },
        { char: "♏", sign: "Scorpio", start: "10-23", end: "11-21" },
        { char: "♐", sign: "Sagittarius", start: "11-22", end: "12-21" },
        { char: "♑", sign: "Capricorn", start: "12-22", end: "12-31" }
    ];

    // Simple rough lookup is fine for this demo, calculating by comparing MM-DD strings
    const dateStr = (month < 10 ? '0' + month : month) + '-' + (day < 10 ? '0' + day : day);

    const found = zodiacTable.find(z => dateStr >= z.start && dateStr <= z.end);
    return found ? found.sign : "Capricorn";
}

function updateUI(age, nextBirthday, zodiac, dayBorn, totalHours) {
    dashboard.classList.remove('hidden');

    animateValue(document.getElementById('years'), age.years);
    animateValue(document.getElementById('months'), age.months);
    animateValue(document.getElementById('days'), age.days);

    document.getElementById('next-birthday').innerText = `${nextBirthday} Days`;
    document.getElementById('zodiac-sign').innerText = zodiac;
    document.getElementById('day-born').innerText = dayBorn;
    document.getElementById('total-hours').innerText = totalHours.toLocaleString();

    // Re-trigger animation
    dashboard.style.animation = 'none';
    dashboard.offsetHeight; /* trigger reflow */
    dashboard.style.animation = null;
}

function animateValue(obj, end) {
    const start = 0;
    const duration = 1500;
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3); // Cubic ease out

        obj.innerHTML = Math.floor(progress * (end - start) + start);

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = end;
        }
    };
    window.requestAnimationFrame(step);
}
