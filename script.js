document.getElementById('calculate-btn').addEventListener('click', calculateAge);

// Set max date to today
const dateInput = document.getElementById('birthdate');
dateInput.max = new Date().toISOString().split('T')[0];

function calculateAge() {
    const birthdateValue = dateInput.value;

    if (!birthdateValue) {
        alert("Please select your birthdate first.");
        return;
    }

    const birthDate = new Date(birthdateValue);
    const today = new Date(); // Uses local system time by default

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust for negative days (borrow from previous month)
    if (days < 0) {
        months--;
        // Get days in the previous month
        // 0th day of current month gets the last day of previous month
        const daysInPrevMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += daysInPrevMonth;
    }

    // Adjust for negative months (borrow from previous year)
    if (months < 0) {
        years--;
        months += 12;
    }

    displayResult(years, months, days);
}

function displayResult(years, months, days) {
    const resultContainer = document.getElementById('result');
    const yearsEl = document.getElementById('years');
    const monthsEl = document.getElementById('months');
    const daysEl = document.getElementById('days');

    // Reset animation
    resultContainer.classList.remove('show');
    resultContainer.classList.remove('hidden');

    // Force reflow
    void resultContainer.offsetWidth;

    // Animate numbers
    animateValue(yearsEl, 0, years, 1000);
    animateValue(monthsEl, 0, months, 1000);
    animateValue(daysEl, 0, days, 1000);

    resultContainer.classList.add('show');
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        // Easing function for smoother animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        obj.innerHTML = Math.floor(progress * (end - start) + start);

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = end;
        }
    };
    window.requestAnimationFrame(step);
}
