
const screens = document.querySelectorAll(".screen");

function showScreen(id) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openGift() {
    showScreen("gift");
    burst("🎀");
}

function celebrate() {
    showScreen("celebration");
    launchConfetti();
}

function showLetter() {
    showScreen("letter");
    burst("❤️");
}

function restart() {
    showScreen("welcome");
}

function createParticle(symbol) {
    const particle = document.createElement("span");

    particle.className = "particle";
    particle.innerText = symbol;

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration = (3 + Math.random() * 4) + "s";
    particle.style.fontSize = (18 + Math.random() * 20) + "px";

    document.getElementById("decor").appendChild(particle);

    setTimeout(() => particle.remove(), 7500);
}

function burst(symbol) {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createParticle(symbol), i * 70);
    }
}

function launchConfetti() {
    const symbols = ["🎈", "💖", "🎉", "✨", "🌸", "🎊", "⭐"];

    for (let i = 0; i < 55; i++) {
        setTimeout(() => {
            const symbol = symbols[Math.floor(Math.random() * symbols.length)];
            createParticle(symbol);
        }, i * 65);
    }
}

// Background decoration
setInterval(() => {
    const symbols = ["✨", "🌸", "💗", "⭐"];
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    createParticle(symbol);
}, 1100);
