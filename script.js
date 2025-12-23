const btn = document.getElementById("revealBtn");
const text = document.getElementById("hiddenText");
const music = document.getElementById("bgMusic");

btn.addEventListener("click", () => {
  text.style.display = "block";
  music.play();
});
