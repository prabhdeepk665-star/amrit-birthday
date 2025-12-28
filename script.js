// Surprise alert + confetti
function surpriseConfetti() {
  alert("💖 Happy Birthday Amrit Didiii! You are loved more than you know 🎂🎉");
  for (let i = 0; i < 100; i++) {
    createConfetti();
  }
}

// Balloons floating continuously
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.className = "balloon";
  balloon.style.left = Math.random() * window.innerWidth + "px";
  balloon.style.backgroundColor = `hsl(${Math.random()*360}, 70%, 60%)`;
  balloon.style.animationDuration = (6 + Math.random()*4) + "s";
  document.body.appendChild(balloon);
  setTimeout(() => balloon.remove(), 10000);
}
setInterval(createBalloon, 500);

// Confetti
function createConfetti() {
  const confetti = document.createElement("div");
  confetti.className = "confetti";
  confetti.style.left = Math.random() * window.innerWidth + "px";
  confetti.style.backgroundColor = `hsl(${Math.random()*360}, 70%, 60%)`;
  confetti.style.width = Math.random() * 12 + 5 + "px";
  confetti.style.height = confetti.style.width;
  confetti.style.animationDuration = (2 + Math.random()*2) + "s";
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 3000);
}
