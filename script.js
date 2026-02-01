// Elements
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");
const letterWindow = document.querySelector(".letter-window");
const bgMusic = document.getElementById("bg-music"); 

let step = 1;

function heartBurst() {
    for (let i = 0; i < 18; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.textContent = "💖";

        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = window.innerHeight / 2 + "px";

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 1200);
    }
}

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(() => { });
    }

    setTimeout(() => {
        letterWindow.classList.add("open");
    }, 50);
});

noBtn.addEventListener("mouseover", () => {
    const distance = 220;
    const angle = Math.random() * Math.PI * 2;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(
    ${Math.cos(angle) * distance}px,
    ${Math.sin(angle) * distance}px
  )`;
});

yesBtn.addEventListener("click", () => {
    if (step === 1) {
        step = 2;

        buttons.style.display = "none";

        title.style.opacity = "0";

        setTimeout(() => {
            title.textContent = "I love you too 💖";
            title.style.opacity = "1";
            heartBurst();
        }, 150);
        setTimeout(() => {
            title.style.opacity = "0";

            setTimeout(() => {
                title.textContent = "Will you be my Valentine? 💘";
                title.style.opacity = "1";
                buttons.style.display = "flex"; 
            }, 150);
        }, 3000);

    } else if (step === 2) {

        title.textContent = "Yippeeee 💕";
        catImg.src = "cat_dance.gif";

        letterWindow.classList.add("final");
        buttons.style.display = "none";
        finalText.style.display = "block";
    }
});
