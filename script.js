const envelope = document.getElementById("envelope");

function createBouquetFlower(x, y) {
  const el = document.createElement("div");
  el.className = "bouquet-flower";
  el.style.left = x + "px";
  el.style.top = y + "px";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

envelope.addEventListener("click", () => {
  const rect = envelope.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  // big bouquet explosion
  for (let i = 0; i < 120; i++) {
    const angle = (Math.PI * 2 * i) / 120;
    const radius = 60 + Math.random() * 140;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    createBouquetFlower(x, y);
  }
});

