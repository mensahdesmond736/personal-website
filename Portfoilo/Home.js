const messageElement = document.getElementById('welcome-message');
        const now = new Date();
        const hour = now.getHours();
        let greeting;

        if (hour < 12) {
            greeting = "Good morning!";
        } else if (hour < 18) {
            greeting = "Good afternoon!";
        } else {
            greeting = "Good evening!";
        }

        messageElement.textContent = `${greeting} Welcome to my digital studio! I'm a passionate web developer and a graphic designer.`;