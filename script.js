console.log("JS loaded");

window.onload = () => {
  const startArea = document.getElementById("startArea");
  const scene = document.getElementById("scene");
  const seed = document.getElementById("seed");
  const ground = document.getElementById("ground");
  const treeArea = document.getElementById("treeArea");
  const textArea = document.getElementById("textArea");
  const canvas = document.getElementById("treeCanvas");
  const ctx = canvas.getContext("2d");

  // FIX canvas size
  canvas.width = 300;
  canvas.height = 350;

  startArea.addEventListener("click", () => {
    startArea.style.display = "none";
    scene.classList.remove("hidden");

    seed.classList.add("fall");

    setTimeout(() => {
      ground.style.opacity = "1";
      seed.style.display = "none";
      growTree();
    }, 1500);
  });

  function growTree() {
  const canvas = document.getElementById("treeCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = 300;
  canvas.height = 350;

  // Draw trunk
  ctx.fillStyle = "#f2a1b3";
  ctx.fillRect(138, 220, 24, 120);

  let points = [];
  let t = 0;

  // Generate heart-shape points
  while (t < Math.PI * 2) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);

    points.push({
      x: 150 + x * 6,
      y: 140 - y * 6
    });

    t += 0.02;
  }

  let count = 0;
  const bloom = setInterval(() => {
    const p = points[Math.floor(Math.random() * points.length)];
    drawSmallHeart(ctx, p.x, p.y);
    count++;

    if (count > 300) {
      clearInterval(bloom);
      shiftTree(); // moves tree right + starts text
    }
  }, 15);
}

function drawSmallHeart(ctx, x, y) {
  const size = Math.random() * 5 + 3;
  const colors = ["#ff5fa2", "#ff7eb3", "#ff9acb", "#ffb6d9"];

  ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - size, y - size, x - size * 2, y + size, x, y + size * 2);
  ctx.bezierCurveTo(x + size * 2, y + size, x + size, y - size, x, y);
  ctx.fill();
}


  function drawHeart(x, y, s) {
    ctx.fillStyle = ["#ff69b4", "#ff1493", "#ffa07a"][Math.floor(Math.random() * 3)];
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - s, y - s, x - 2 * s, y + s, x, y + 2 * s);
    ctx.bezierCurveTo(x + 2 * s, y + s, x + s, y - s, x, y);
    ctx.fill();
  }

  function shiftTree() {
    treeArea.classList.add("shiftRight");
    typeText();
  }

  const lines = [
    "Hey you 💖",
    "Happy Birthday 🎉",
    "May God bless you 🌸",
    "And give you endless happiness ✨",
    "Just saying… you’re really special 💕"
  ];

  let l = 0, c = 0;

  function typeText() {
    if (l < lines.length) {
      if (c < lines[l].length) {
        textArea.innerHTML += lines[l][c++];
        setTimeout(typeText, 60);
      } else {
        textArea.innerHTML += "<br>";
        l++; c = 0;
        setTimeout(typeText, 400);
      }
    }
  }
};
