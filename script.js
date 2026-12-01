const button = document.getElementById("btn");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");

button.addEventListener("click", () => {
  title.textContent = "Git is tracking your changes!";
  subtitle.textContent = "Ready to commit this update in PowerShell.";
});