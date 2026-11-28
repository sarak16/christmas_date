const envelopeWrapper = document.getElementById("envelopeWrapper");
const questionBox = document.getElementById("questionBox");
const finalBox = document.getElementById("finalBox");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");


// Open envelope

envelopeWrapper.addEventListener("click", function () {

    envelopeWrapper.classList.add("open");

    setTimeout(function () {

        envelopeWrapper.style.display = "none";
        questionBox.style.display = "block";

    }, 1800);

});


// No button runs away

function moveNoButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

noBtn.addEventListener("mouseover", moveNoButton);

noBtn.addEventListener("touchstart", function (e) {
    e.preventDefault();
    moveNoButton();
});

noBtn.addEventListener("click", function (e) {
    e.preventDefault();
    moveNoButton();
});


// Yes button

yesBtn.addEventListener("click", function () {

    questionBox.style.display = "none";
    noBtn.style.display = "none";

    finalBox.style.display = "block";

    createHearts();

});


// Falling hearts

function createHearts() {

    for (let i = 0; i < 40; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = Math.random() > 0.5 ? "❤️" : "❄️";

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "-30px";
        heart.style.fontSize = (Math.random() * 20 + 15) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "1000";

        document.body.appendChild(heart);

        const duration = Math.random() * 3 + 3;

        heart.animate(
            [
                { transform: "translateY(0)", opacity: 1 },
                { transform: `translateY(${window.innerHeight + 100}px)`, opacity: 0 }
            ],
            {
                duration: duration * 1000,
                easing: "linear"
            }
        );

        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

}