
const giftBox = document.getElementById("giftBox");
const giftResult = document.getElementById("giftResult");

giftBox.addEventListener("click", () => {
    giftBox.style.transform = "scale(0)";
    giftBox.style.opacity = "0";

    setTimeout(() => {
        giftBox.style.display = "none";
        giftResult.classList.add("show");
        partyConfetti();
    }, 300);
});

const envelope = document.getElementById("envelope");
const letterBtn = document.getElementById("letterBtn");
const letterPaper = document.getElementById("letterPaper");

letterBtn.addEventListener("click", () => {
    const isOpen = letterPaper.classList.toggle("show");

    envelope.classList.toggle("open", isOpen);

    letterBtn.textContent = isOpen
        ? "نامه رو ببند"
        : "نامه رو باز کن!";

    if (isOpen) {
        letterPaper.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

        partyConfetti();
    }
});

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

// PARTY CONFETTI
function partyConfetti() {

    const symbols = ["🎉", "✨", "★", "🎀", "✦", "💗", "🎊"];

    for (let i = 0; i < 55; i++) {

        const item = document.createElement("span");

        item.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-30px";
        item.style.fontSize = (15 + Math.random() * 20) + "px";
        item.style.zIndex = "9999";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const duration = 1800 + Math.random() * 2200;

        item.animate([
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 1
            },
            {
                transform:
                    `translate(${Math.random() * 150 - 75}px, ${window.innerHeight + 80}px) rotate(700deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        setTimeout(() => item.remove(), duration);
    }
}

// FLOATING BACKGROUND STARS
const bg = document.getElementById("confettiBg");

for (let i = 0; i < 20; i++) {
    const star = document.createElement("span");

    star.textContent = "✦";
    star.style.position = "absolute";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.opacity = ".12";
    star.style.fontSize = "20px";
    star.style.pointerEvents = "none";

    bg.appendChild(star);
}

// BACK TO THE PARTY
document.getElementById("againBtn").addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    partyConfetti();
});