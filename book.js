const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const book = document.querySelector("#book");
const papers = Array.from(document.querySelectorAll(".paper"));

prevBtn.addEventListener("click", goPrevPage);
nextBtn.addEventListener("click", goNextPage);

let currentLocation = 1;
const numOfPapers = papers.length; // 8
const maxLocation = numOfPapers + 1; // 9
const flipDuration = 600;

function setInitialStackOrder() {
  papers.forEach((paper, index) => {
    paper.style.zIndex = numOfPapers - index;
  });
}

function openBook() {
  book.style.transform = "translateX(50%)";
  prevBtn.style.transform = "translateX(-180px)";
  nextBtn.style.transform = "translateX(180px)";
}

function closeBook(isAtBeginning) {
  book.style.transform = isAtBeginning ? "translateX(0%)" : "translateX(100%)";
  prevBtn.style.transform = "translateX(0px)";
  nextBtn.style.transform = "translateX(0px)";
}

function goNextPage() {
  if (currentLocation >= maxLocation) return;

  const paperIndex = currentLocation - 1;
  const targetPaper = papers[paperIndex];

  if (currentLocation === 1) {
    openBook();
  } else if (currentLocation === numOfPapers) {
    closeBook(false);
  }

  targetPaper.classList.add("flipped");

  // Swap z-index halfway through the turn so flipped pages stack cleanly on the left
  setTimeout(() => {
    targetPaper.style.zIndex = paperIndex + 1;
  }, flipDuration / 2);

  currentLocation++;
}

function goPrevPage() {
  if (currentLocation <= 1) return;

  currentLocation--;
  const paperIndex = currentLocation - 1;
  const targetPaper = papers[paperIndex];

  if (currentLocation === 1) {
    closeBook(true);
  } else {
    openBook();
  }

  // Bring the turning paper above the flipped stack immediately before rotating back
  targetPaper.style.zIndex = numOfPapers + 1;
  targetPaper.classList.remove("flipped");

  setTimeout(() => {
    targetPaper.style.zIndex = numOfPapers - paperIndex;
  }, flipDuration / 2);
}

setInitialStackOrder();
