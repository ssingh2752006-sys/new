const btn = document.getElementById("listen-btn");
const statusText = document.getElementById("status");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.lang = "en-IN";
recognition.continuous = false;

btn.addEventListener("click", () => {
    recognition.start();
    statusText.innerText = "Listening...";
});

recognition.onresult = (event) => {
    const command = event.results[0][0].transcript.toLowerCase();
    statusText.innerText = "You said: " + command;
    speak(command);
};

function speak(message) {
    const speech = new SpeechSynthesisUtterance();
    speech.text = getResponse(message);
    speech.lang = "en-IN";
    window.speechSynthesis.speak(speech);
}

function getResponse(command) {

    if (command.includes("hello")) {
        return "Hello Suryansh, how can I help you?";
    }

    else if (command.includes("time")) {
        const time = new Date().toLocaleTimeString();
        return "The time is " + time;
    }

    else if (command.includes("date")) {
        const date = new Date().toDateString();
        return "Today is " + date;
    }

    else if (command.includes("open google")) {
        window.open("https://google.com", "_blank");
        return "Opening Google";
    }

    else if (command.includes("open youtube")) {
        window.open("https://youtube.com", "_blank");
        return "Opening YouTube";
    } 
    else if (command.includes("open whatsAPP")) {
        window.open("https://whatsAPP.com", "_blank");
        return "Opening whatsAPP";
    }     

    else {
        return "Sorry, I did not understand that. Please try again.";
    }
}
