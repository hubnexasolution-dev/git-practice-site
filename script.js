let count = 0;
const button = document.getElementById("btn");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");

button.addEventListener("click", () => {
  count++;
  title.textContent = `Clicked ${count} time(s)!`;
  subtitle.textContent = "Tracked safely on the feature-counter branch.";
});