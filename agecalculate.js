const userInput = document.getElementById("date");
        const result = document.getElementById("result");

        // Future date select nahi kar sakte
        userInput.max = new Date().toLocaleDateString("en-CA");

        function calculateAge() {

            // Purana result clear karo
            result.innerHTML = "";
            result.classList.remove("error");

            // Check karo date select hui hai ya nahi
            if (!userInput.value) {
                showError("Please select your date of birth.");
                return;
            }

            const birthDate = new Date(userInput.value + "T00:00:00");

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Future date validation
            if (birthDate > today) {
                showError("Date of birth cannot be in the future.");
                return;
            }

            let d1 = birthDate.getDate();
            let m1 = birthDate.getMonth() + 1;
            let y1 = birthDate.getFullYear();

            let d2 = today.getDate();
            let m2 = today.getMonth() + 1;
            let y2 = today.getFullYear();

            let years = y2 - y1;
            let months = m2 - m1;
            let days = d2 - d1;

            // Days negative hain to previous month se days borrow karo
            if (days < 0) {
                months--;

                const previousMonthDays =
                    new Date(y2, m2 - 1, 0).getDate();

                days += previousMonthDays;
            }

            // Months negative hain to year borrow karo
            if (months < 0) {
                years--;
                months += 12;
            }

            result.innerHTML =
                `You are <span>${years}</span> years, 
                <span>${months}</span> months and 
                <span>${days}</span> days old.`;
        }

        function showError(message) {
            result.textContent = message;
            result.classList.add("error");
        }