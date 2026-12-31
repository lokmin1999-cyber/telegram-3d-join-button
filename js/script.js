// Change this to your Telegram username (without @)
const USERNAME = "usernamehere";

const button = document.querySelector(".tg-btn");
const pill = button.querySelector(".pill");

button.href = "https://t.me/" + USERNAME;
button.querySelector(".user").textContent = "@" + USERNAME;

// Shrink long usernames so they stay inside the button
const user = button.querySelector(".user");
if (USERNAME.length > 13) user.style.fontSize = (3.9 * 13 / USERNAME.length) + "em";

button.addEventListener("click", (e) => {
  // Ripple from the click point (centre for keyboard clicks)
  const box = pill.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = (e.detail ? e.clientX - box.left : box.width / 2) + "px";
  ripple.style.top = (e.detail ? e.clientY - box.top : box.height / 2) + "px";
  pill.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());

  // Press and "send" animation
  button.classList.add("pressed", "sent");
  setTimeout(() => button.classList.remove("pressed"), 180);
  setTimeout(() => button.classList.remove("sent"), 700);
});
