const form = document.getElementById('contactForm');
        const emailInput = document.getElementById('email');
        const emailError = document.getElementById('emailError');

        form.addEventListener('submit', function(event) {
            if (!validateEmail(emailInput.value)) {
                event.preventDefault(); // Stop the form from submitting
                emailError.style.display = 'block';
            } else {
                emailError.style.display = 'none';
                alert('Message sent successfully!'); // A simple success message
            }
        });

        function validateEmail(email) {
            const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
            return re.test(String(email).toLowerCase());
        }