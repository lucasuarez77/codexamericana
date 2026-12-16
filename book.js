const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const book = document.querySelector("#book");
const papers = Array.from(document.querySelectorAll(".paper"));

let currentLocation = 1; // 1 = closed front cover, 2..8 = open spreads, 9 = closed back
const numOfPapers = papers.length; // 8
const maxLocation = numOfPapers + 1; // 9
const flipDuration = 600;

function updateButtons() {
  prevBtn.disabled = currentLocation <= 1;
  nextBtn.disabled = currentLocation >= maxLocation;
}

function getButtonOffset() {
  if (window.innerWidth <= 600) return 80;
  if (window.innerWidth <= 900) return 110;
  return 140;
}

function setInitialStackOrder() {
  // Paper 0 (front cover) on top, Paper 7 at the bottom
  papers.forEach((paper, index) => {
    paper.style.zIndex = numOfPapers - index;
  });
  updateButtons();
}

function positionBook() {
  const offset = getButtonOffset();

  if (currentLocation === 1) {
    // Closed at front cover
    book.style.transform = "translateX(0%)";
    prevBtn.style.transform = "translateX(0px)";
    nextBtn.style.transform = "translateX(0px)";
  } else if (currentLocation === maxLocation) {
    // All pages flipped to the left stack; shift right so the left-side stack stays centered
    book.style.transform = "translateX(100%)";
    prevBtn.style.transform = `translateX(-${offset}px)`;
    nextBtn.style.transform = `translateX(${offset}px)`;
  } else {
    // Open in the middle
    book.style.transform = "translateX(50%)";
    prevBtn.style.transform = `translateX(-${offset}px)`;
    nextBtn.style.transform = `translateX(${offset}px)`;
  }
}

function goNextPage() {
  if (currentLocation >= maxLocation) return;

  const paperIndex = currentLocation - 1;
  const targetPaper = papers[paperIndex];

  // Keep turning page above remaining unflipped pages while rotating
  targetPaper.style.zIndex = numOfPapers + 2;
  targetPaper.classList.add("flipped");

  currentLocation++;
  positionBook();
  updateButtons();

  // Place flipped page in ascending order on the left stack (1, 2, 3...)
  setTimeout(() => {
    targetPaper.style.zIndex = paperIndex + 1;
  }, flipDuration / 2);
}

function goPrevPage() {
  if (currentLocation <= 1) return;

  currentLocation--;
  const paperIndex = currentLocation - 1;
  const targetPaper = papers[paperIndex];

  // Bring turning page above the left stack while flipping back to the right
  targetPaper.style.zIndex = numOfPapers + 2;
  targetPaper.classList.remove("flipped");

  positionBook();
  updateButtons();

  // Restore original descending stack order on the right
  setTimeout(() => {
    targetPaper.style.zIndex = numOfPapers - paperIndex;
  }, flipDuration / 2);
}

prevBtn.addEventListener("click", goPrevPage);
nextBtn.addEventListener("click", goNextPage);

window.addEventListener("resize", () => {
  positionBook();
});

setInitialStackOrder();
positionBook();