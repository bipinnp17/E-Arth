// Turns each gallery into a sideways row with arrow buttons.
document.querySelectorAll(".gallery-container, .artist-gallery-container").forEach((track) => {
  const wrap = document.createElement("div");
  wrap.className = "carousel";
  track.before(wrap);
  wrap.append(track);

  const [prev, next] = [-1, 1].map((direction) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `carousel-arrow ${direction < 0 ? "prev" : "next"}`;
    button.textContent = direction < 0 ? "‹" : "›";
    button.setAttribute("aria-label", direction < 0 ? "Scroll left" : "Scroll right");
    button.onclick = () => track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: "smooth" });
    wrap.append(button);
    return button;
  });

  const update = () => {
    prev.hidden = track.scrollLeft < 5;
    next.hidden = track.scrollLeft + track.clientWidth > track.scrollWidth - 5;
  };
  track.addEventListener("scroll", update);
  window.addEventListener("resize", update);

  // cards were added or filtered: go back to the start
  new MutationObserver(() => { track.scrollLeft = 0; update(); })
    .observe(track, { childList: true, subtree: true, attributeFilter: ["hidden"] });
  update();
});