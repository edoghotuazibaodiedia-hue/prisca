const quotes = [
    "You're the sun in my day",
    "The wind in my sky",
    "The waves in my ocean",
    "And the beat in my heart",
    "A hidden fire",
    "A pleasant sore",
    "A delectable pain",
    "An agreeable torment",
    "A sweet and throbbing wound",
    "And a gentle death",
];

const quoteElement = document.getElementById("quote")

let quoteCount = 0;
const navElement = document.getElementById("nav")

function incrementQuote(){
    if(quoteCount >= quotes.length){
        setInterval(() => {
            window.location.href = "myTurn.html";
        }, 1000);
        return;
    }

    quoteElement.textContent = quotes[quoteCount]
    quoteElement.classList.add("slideUp")
    quoteCount++
    navElement.textContent = quoteCount
    
};

incrementQuote()

setInterval(() => {
    incrementQuote()
}, 3000);