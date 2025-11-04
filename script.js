const btn = document.getElementById("popBtn");
const container = document.querySelector(".emoji-container");

const emojis = [
  "😂","😍","🔥","✨","🎉","😎","💖","🥳","🚀","🌈","🤩",
  "👑","🌟","❤️","🍀","😜","🫶"
];

btn.addEventListener("click", () => {
  const emoji = document.createElement("div");
  emoji.classList.add("emoji");
  emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

  // Random horizontal position
  emoji.style.left = Math.random() * 90 + "vw";

  container.appendChild(emoji);

  // Remove after animation
  setTimeout(() => emoji.remove(), 2000);
});
