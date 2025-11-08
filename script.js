const quotes = [
    "Believe you can and you're halfway there.",
    "Every moment is a fresh beginning.",
    "Turn your wounds into wisdom.",
    "Dream big. Start small. Act now.",
    "Simplicity is the ultimate sophistication.",
    "You are doing great. Keep going!",
    "Success is not final; failure is not fatal.",
    "Be the energy you want to attract."
];

function generateQuote() {
    const quoteText = document.getElementById("quote");
    const random = Math.floor(Math.random() * quotes.length);

    quoteText.style.opacity = 0;
    
    setTimeout(() => {
        quoteText.innerText = quotes[random];
        quoteText.style.opacity = 1;
    }, 300);
}
