const gift_button = document.getElementById("gift-button");
const gift_overlay = document.getElementById("gift-overlay");
const gift_box = document.getElementById("gift-box");
const gift_card = document.getElementById("gift-card");
const content = document.getElementById("content-1");

const scroll_sound = new Audio("assets/scroll-effect.mp3");
const click_sound = new Audio("assets/click-effect.mp3");
const pop_sound = new Audio("assets/pop-effect.mp3");
const fall_sound = new Audio("assets/fall-effect.mp3");
const bg_music = new Audio("assets/Background-music.mp3");
bg_music.loop = true;
bg_music.volume = 0.4;

function playSound(sound) {
    sound.muted = false;
    sound.currentTime = 0;
    sound.play().catch(() => {});
}

gift_button.addEventListener("click", () => {
    playSound(click_sound);
    playSound(fall_sound);
    bg_music.play().catch(() => {});

    pop_sound.muted = true;
    pop_sound.play().then(() => {
        pop_sound.pause();
        pop_sound.muted = false;
    }).catch(() => {});

    gift_overlay.classList.add("active");
    gift_box.classList.add("active");
    gift_card.classList.add("active");
});

gift_card.addEventListener("animationend", () => {
    playSound(pop_sound);
    setTimeout(() => {
        content.classList.add("active");
    }, 2000);
    
});

gift_overlay.addEventListener("click", () => {
    if (!content.classList.contains("active")) return;

    playSound(scroll_sound);
    document.querySelector("#memories-section").scrollIntoView({behavior: "smooth"}); //เลื่อนไปที่ส่วน memories
});

const memories_button = document.getElementById("memories-button");
const message_lines = document.querySelectorAll("#message-lines p");

memories_button.addEventListener("click", () => {
    playSound(click_sound);
    playSound(scroll_sound);
    document.querySelector("#final-message-section").scrollIntoView({behavior: "smooth"}); //เลื่อนไปที่ส่วน final massage

    message_lines.forEach((line, index) => {
        setTimeout(() => {
            line.classList.add("show");
        }, 2500 * (index + 1));
    });
}, { once: true });

for (let i = 0; i < 60; i++) {
    const snow = document.createElement("div");
    snow.className = "snow";

    const size = Math.random() * 6 + 3;
    const duration = Math.random() * 6 + 6;

    snow.style.width = size + "px";
    snow.style.height = size + "px";
    snow.style.left = Math.random() * 100 + "%";
    snow.style.animationDuration = duration + "s";
    snow.style.animationDelay = -Math.random() * duration + "s";

    document.getElementById("welcome-section").appendChild(snow);
}

document.querySelectorAll("#photo-wall img").forEach((img) => {
    img.addEventListener("pointerenter", () => playSound(pop_sound));
});

const start_screen = document.getElementById("start-screen");

start_screen.addEventListener("click", () => {
    bg_music.play().catch(() => {});
    start_screen.classList.add("hide");
}, { once: true });