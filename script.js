const startButton = document.querySelector("#start-button");
const status = document.querySelector("#status");

startButton.addEventListener("click", () => {
  status.textContent = "You're all set. Open the project files and make them yours.";
});
