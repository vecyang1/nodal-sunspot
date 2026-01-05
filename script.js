document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculate-btn');
    const dateInput = document.getElementById('birthdate');
    const resultsArea = document.getElementById('results-area');

    // Default max to today
    dateInput.max = new Date().toISOString().split('T')[0];

    calculateBtn.addEventListener('click', calculate);

    function calculate() {
        const inputVal = dateInput.value;
        if (!inputVal) return;

        const birthDate = new Date(inputVal);
        const today = new Date();

        // Core Age
        const age = getPreciseAge(birthDate, today);
        updateText('years', age.years);
        updateText('months', age.months);
        updateText('days', age.days);

        // Secondary Stats
        const nextBday = getDaysUntilBirthday(birthDate, today);
        updateText('next-birthday', nextBday);

        const zodiac = getZodiacSign(birthDate);
        updateText('zodiac', zodiac);

        const totalWeeks = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24 * 7));
        updateText('total-weeks', totalWeeks.toLocaleString());

        // Reveal
        resultsArea.classList.remove('hidden');
    }

    function getPreciseAge(start, end) {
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
        return { years, months, days };
    }

    function getDaysUntilBirthday(birthDate, today) {
        let next = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
        if (today > next) {
            next.setFullYear(today.getFullYear() + 1);
        }
        return Math.ceil((next - today) / (1000 * 60 * 60 * 24));
    }

    function getZodiacSign(date) {
        const day = date.getDate();
        const month = date.getMonth() + 1;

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
        return "";
    }

    function updateText(id, text) {
        const el = document.getElementById(id);
        el.innerText = text;

        // Subtle pop animation
        el.animate([
            { transform: 'scale(0.95)', opacity: 0.5 },
            { transform: 'scale(1)', opacity: 1 }
        ], { duration: 300, easing: 'ease-out' });
    }
});
