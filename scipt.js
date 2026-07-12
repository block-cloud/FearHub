const text = document.getElementById("coming");

const words = [
    "COMING SOON",
    "THE TRUTH IS CLOSER",
    "DO NOT LOOK BACK",
    "THEY SEE EVERYTHING",
    "COMING SOON"
];

let i = 0;

setInterval(() => {

    text.style.opacity = "0";

    setTimeout(() => {

        i = (i + 1) % words.length;

        text.textContent = words[i];

        text.style.opacity = "1";

    }, 400);

}, 6000);