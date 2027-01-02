// Thick, slow water ripple on the hero logo, and a soft glow that follows the mouse.
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

function ripple(img) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const copy = document.createElement("canvas"); // still picture to cut tiles from
  const TILE = 4;        // smaller = smoother but heavier
  const DURATION = 2800; // ms each ripple lasts
  const STRENGTH = 5;    // pixels of movement
  const SPEED = 9;       // lower = slower waves
  let waves = [];
  let running = false;

  canvas.style.cssText = "position:absolute;pointer-events:none;display:none";
  img.parentElement.style.position = "relative";
  img.after(canvas);

  function prepare() {
    const w = img.offsetWidth, h = img.offsetHeight;
    canvas.width = copy.width = w;
    canvas.height = copy.height = h;
    Object.assign(canvas.style, { left: `${img.offsetLeft}px`, top: `${img.offsetTop}px`, width: `${w}px`, height: `${h}px` });
    const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * scale, dh = img.naturalHeight * scale;
    copy.getContext("2d").drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  }

  function frame(now) {
    waves = waves.filter((wave) => now - wave.start < DURATION);
    if (!waves.length) {
      running = false;
      canvas.style.display = "none";
      img.style.opacity = "";
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y += TILE) {
      for (let x = 0; x < canvas.width; x += TILE) {
        let sx = x, sy = y;
        for (const wave of waves) {
          const dx = x - wave.x, dy = y - wave.y;
          const distance = Math.hypot(dx, dy) || 1;
          const age = (now - wave.start) / DURATION;
          // eases in, then dies away like a ripple in something thick
          const fade = Math.min(1, age * 6) * (1 - age) ** 2;
          const push = STRENGTH * fade * Math.sin(distance / 12 - age * SPEED) * Math.exp(-distance / 80);
          sx += (dx / distance) * push;
          sy += (dy / distance) * push;
        }
        ctx.drawImage(copy, sx, sy, TILE, TILE, x, y, TILE, TILE);
      }
    }
    requestAnimationFrame(frame);
  }

  let last = 0;
  img.addEventListener("pointermove", (event) => {
    const now = performance.now();
    if (now - last < 350 || !img.complete) return; // few ripples, so it stays calm
    last = now;
    if (!running) prepare();
    waves.push({ x: event.offsetX, y: event.offsetY, start: now });
    if (!running) {
      running = true;
      canvas.style.display = "block";
      img.style.opacity = "0";
      requestAnimationFrame(frame);
    }
  });
}

function cursorGlow() {
  const FOLLOW = 0.2; // lower = slower, 1 = instant
  const glow = document.createElement("div");
  glow.style.cssText = `position:fixed;left:0;top:0;width:100px;height:100px;margin:-50px 0 0 -50px;
    border-radius:50%;pointer-events:none;z-index:9999;mix-blend-mode:screen;opacity:0;transition:opacity 0.3s;
    background:radial-gradient(circle, rgba(237, 211, 11, 0.32), rgba(254, 240, 138, 0.07) 40%, transparent 70%)`;
  document.body.append(glow);

  let mouseX = 0, mouseY = 0, x = 0, y = 0;
  window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    glow.style.opacity = "1";
  });
  document.documentElement.addEventListener("pointerleave", () => { glow.style.opacity = "0"; });

  (function move() {
    // close a small part of the remaining distance on every frame
    x += (mouseX - x) * FOLLOW;
    y += (mouseY - y) * FOLLOW;
    glow.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(move);
  })();
}
const logo = document.querySelector(".logo-container img");
if (!calm && logo) ripple(logo);
if (canHover) cursorGlow();