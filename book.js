const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");
const book = document.querySelector("#book");
const papers = Array.from(document.querySelectorAll(".paper"));

let currentLocation = 1; // 1 = front cover (p.1), 2..8 = spreads, 9 = back cover (p.16)
const numOfPapers = papers.length; // 8
const maxLocation = numOfPapers + 1; // 9
const flipDuration = 600;

let isFlipping = false;
let flipTimer = null;

function emitFlipState() {
  document.body.classList.toggle("is-page-turning", isFlipping);
  document.dispatchEvent(
    new CustomEvent("codex:flipstate", {
      detail: { isFlipping, currentLocation }
    })
  );
}

function updateButtons() {
  prevBtn.disabled = isFlipping || currentLocation <= 1;
  nextBtn.disabled = isFlipping || currentLocation >= maxLocation;
}

function getButtonOffset() {
  if (window.innerWidth <= 600) return 80;
  if (window.innerWidth <= 900) return 110;
  return 140;
}

function setInitialStackOrder() {
  papers.forEach((paper, index) => {
    paper.style.zIndex = numOfPapers - index;
  });
  updateButtons();
}

function positionBook() {
  const offset = getButtonOffset();

  if (currentLocation === 1) {
    book.style.transform = "translateX(0%)";
    prevBtn.style.transform = "translateX(0px)";
    nextBtn.style.transform = "translateX(0px)";
  } else if (currentLocation === maxLocation) {
    book.style.transform = "translateX(100%)";
    prevBtn.style.transform = `translateX(-${offset}px)`;
    nextBtn.style.transform = `translateX(${offset}px)`;
  } else {
    book.style.transform = "translateX(50%)";
    prevBtn.style.transform = `translateX(-${offset}px)`;
    nextBtn.style.transform = `translateX(${offset}px)`;
  }
}

function beginFlip(direction) {
  if (isFlipping) return;
  if (direction === "next" && currentLocation >= maxLocation) return;
  if (direction === "prev" && currentLocation <= 1) return;

  isFlipping = true;
  emitFlipState();
  updateButtons();

  if (direction === "next") {
    const paperIndex = currentLocation - 1;
    const targetPaper = papers[paperIndex];

    targetPaper.style.zIndex = numOfPapers + 2;
    targetPaper.classList.add("flipped");

    currentLocation++;
    positionBook();

    clearTimeout(flipTimer);
    setTimeout(() => {
      targetPaper.style.zIndex = paperIndex + 1;
    }, flipDuration / 2);

    flipTimer = setTimeout(() => {
      isFlipping = false;
      emitFlipState();
      updateButtons();
    }, flipDuration);
  } else {
    currentLocation--;
    const paperIndex = currentLocation - 1;
    const targetPaper = papers[paperIndex];

    targetPaper.style.zIndex = numOfPapers + 2;
    targetPaper.classList.remove("flipped");

    positionBook();

    clearTimeout(flipTimer);
    setTimeout(() => {
      targetPaper.style.zIndex = numOfPapers - paperIndex;
    }, flipDuration / 2);

    flipTimer = setTimeout(() => {
      isFlipping = false;
      emitFlipState();
      updateButtons();
    }, flipDuration);
  }
}

function goNextPage() {
  beginFlip("next");
}

function goPrevPage() {
  beginFlip("prev");
}

prevBtn.addEventListener("click", goPrevPage);
nextBtn.addEventListener("click", goNextPage);

window.addEventListener("resize", () => {
  positionBook();
});

setInitialStackOrder();
positionBook();
emitFlipState();