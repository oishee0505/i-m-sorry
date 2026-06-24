let currentPage = 0;

const pages = document.querySelectorAll(".page");

function showPage(index) {
  pages.forEach((page) => page.classList.remove("active"));
  pages[index].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextPage() {
  if (currentPage < pages.length - 1) {
    currentPage++;
    showPage(currentPage);
  }
}

function restart() {
  currentPage = 0;
  showPage(currentPage);
}

const revealBtn = document.getElementById("revealBtn");
const hiddenLines = document.querySelectorAll(".hidden-line");
const secondaryBtn = document.querySelector("button.secondary");

let lineIndex = 0;

revealBtn.addEventListener("click", () => {
  if (lineIndex < hiddenLines.length) {
    hiddenLines[lineIndex].classList.add("show");
    lineIndex++;
  }

  if (lineIndex === hiddenLines.length) {
    revealBtn.style.display = "none";
    secondaryBtn.style.display = "inline-block";
  }
});