const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.go));
});

document.getElementById("yesBtn").addEventListener("click", () => {
  document.getElementById("answerHint").textContent = "Рақмет. Сенің шешімің мен үшін маңызды ❤️";
  showScreen("letter");
});

document.getElementById("noBtn").addEventListener("click", () => {
  document.getElementById("answerHint").textContent =
    "Түсінемін. Саған уақыт керек болса, асықпай ойлан. Мен шешіміңді құрметтеймін.";
});

const starLayer = document.getElementById("stars");
for (let i = 0; i < 85; i++) {
  const star = document.createElement("i");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 4 + "s";
  star.style.opacity = 0.25 + Math.random() * 0.75;
  starLayer.appendChild(star);
}

const heartLayer = document.getElementById("hearts");
for (let i = 0; i < 12; i++) {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = "♥";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.bottom = "-30px";
  heart.style.fontSize = (10 + Math.random() * 14) + "px";
  heart.style.animationDelay = (Math.random() * 8) + "s";
  heart.style.animationDuration = (7 + Math.random() * 5) + "s";
  heartLayer.appendChild(heart);
}

// Extra background: soft glowing bokeh, shooting stars and falling petals
const bokehLayer = document.getElementById("bokeh");
for (let i = 0; i < 16; i++) {
  const dot = document.createElement("i"); dot.className = "bokeh-dot";
  const size = 18 + Math.random() * 52;
  dot.style.width = size + "px"; dot.style.height = size + "px";
  dot.style.left = Math.random() * 100 + "%"; dot.style.top = Math.random() * 100 + "%";
  dot.style.animationDelay = Math.random() * 5 + "s"; bokehLayer.appendChild(dot);
}
const shootingLayer = document.getElementById("shootingStars");
for (let i = 0; i < 4; i++) {
  const shooting = document.createElement("i"); shooting.className = "shooting-star";
  shooting.style.left = (25 + Math.random() * 80) + "%";
  shooting.style.top = (5 + Math.random() * 55) + "%";
  shooting.style.animationDelay = (i * 2.2 + Math.random() * 2) + "s";
  shootingLayer.appendChild(shooting);
}
const petalLayer = document.getElementById("petals");
for (let i = 0; i < 14; i++) {
  const petal = document.createElement("i"); petal.className = "petal";
  petal.style.left = Math.random() * 100 + "%";
  petal.style.animationDelay = Math.random() * 12 + "s";
  petal.style.animationDuration = (10 + Math.random() * 8) + "s";
  petalLayer.appendChild(petal);
}

// Interactive wishes and gift reveal
document.querySelectorAll(".wish-star").forEach((star) => {
  star.addEventListener("click", () => {
    document.getElementById("wishResult").textContent = star.dataset.wish;
    document.querySelectorAll(".wish-star").forEach(s => s.classList.remove("selected"));
    star.classList.add("selected");
  });
});

const giftBox = document.getElementById("giftBox");
const revealGift = () => {
  giftBox.textContent = "💝";
  document.getElementById("complimentCard").classList.add("revealed");
};
giftBox.addEventListener("click", revealGift);
giftBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    revealGift();
  }
});
