
// گرفتن عناصر صفحه
const startBtn = document.getElementById("startBtn");
const letterBtn = document.getElementById("letterBtn");
const envelope = document.getElementById("envelope");
const blowBtn = document.getElementById("blowBtn");
const flame = document.getElementById("flame");
const cakeMessage = document.getElementById("cakeMessage");
const giftBtn = document.getElementById("giftBtn");
const gift = document.getElementById("gift");
const giftMessage = document.getElementById("giftMessage");
const againBtn = document.getElementById("againBtn");

// صدای تشویق با افکت بصری!
function celebrate() {
    const container = document.getElementById("confetti-container");
    const colors = [
        "#ff4f9a",
        "#fee440",
        "#00bbf9",
        "#9b5de5",
        "#00f5d4",
        "#ff914d"
    ];

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "2px";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5500);
    }
}

// دکمه شروع سورپرایز
startBtn.addEventListener("click", () => {
    document.querySelector(".section").scrollIntoView({
        behavior: "smooth"
    });

    celebrate();
});

// باز کردن نامه
letterBtn.addEventListener("click", () => {
    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        letterBtn.textContent = "ببندش 😜";
        celebrate();
    } else {
        letterBtn.textContent = "نامه رو باز کن 💌";
    }
});

// فوت کردن شمع
blowBtn.addEventListener("click", () => {
    flame.classList.add("off");

    cakeMessage.textContent =
        "واااای! آرزوت برآورده بشه بابااا! 🥹💖";

    blowBtn.textContent = "تولدت مبارککک! 🎉";

    celebrate();
});

// باز کردن هدیه
function openGift() {
    giftMessage.classList.add("show");
    gift.querySelector(".gift-emoji").textContent = "🎊";
    giftBtn.textContent = "سورپرایزت مبارک! 💗";

    celebrate();

    giftMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

giftBtn.addEventListener("click", openGift);
gift.addEventListener("click", openGift);

// جشن دوباره
againBtn.addEventListener("click", () => {
    celebrate();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
