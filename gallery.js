const grid = document.querySelector("main");
const modes = document.querySelectorAll(".modes button");
const viewer = document.querySelector("dialog");
const photo = document.querySelector("#full");
const label = document.querySelector("#name");
const slides = [];
let index = 0;

modes.forEach((button, i) => {
  button.onclick = () => {
    grid.classList.toggle("compact", i === 1);
    modes.forEach(item => item.setAttribute("aria-pressed", item === button));
  };
});

function show(n) {
  index = (n + slides.length) % slides.length;
  const {name, path} = slides[index];
  photo.src = path;
  photo.alt = name;
  label.textContent = name;
}

for (const card of grid.children) {
  const name = card.textContent.trim();
  const start = slides.length;
  const files = card.dataset.files.split(" ");
  files.forEach(file => slides.push({name, path: `photos/${file}.webp`}));
  card.setAttribute("aria-haspopup", "dialog");
  card.onclick = () => {
    show(start);
    viewer.showModal();
  };
}

viewer.querySelector(".close").onclick = () => viewer.close();
viewer.querySelector(".prev").onclick = () => show(index - 1);
viewer.querySelector(".next").onclick = () => show(index + 1);
viewer.onkeydown = event => {
  if (event.key === "ArrowLeft") show(index - 1);
  if (event.key === "ArrowRight") show(index + 1);
};
const stage = viewer.querySelector(".stage");
stage.onclick = event => {
  if (event.target === stage) viewer.close();
};
let start;
stage.ontouchstart = event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
};
stage.ontouchend = event => {
  if (!start || window.visualViewport?.scale > 1) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.5)) show(index + (dx < 0 ? 1 : -1));
  start = null;
};
