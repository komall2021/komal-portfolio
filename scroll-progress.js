// The rail is decorative. Its fill and dot are drawn in style.css.
const track = document.querySelector(".page-scroll-track");

if (track) {
  let framePending = false;

  // Convert the current vertical position into a percentage of the scrollable page.
  function paintProgress() {
    framePending = false;
    const page = document.scrollingElement;
    const scrollableHeight = page.scrollHeight - page.clientHeight;
    const progress = scrollableHeight > 0
      ? Math.min(1, Math.max(0, page.scrollTop / scrollableHeight))
      : 0;

    track.hidden = scrollableHeight <= 0;
    track.style.setProperty("--progress", `${progress * 100}%`);
  }

  // Combine rapid scroll and resize events into one update per animation frame.
  function requestPaint() {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(paintProgress);
    }
  }

  window.addEventListener("scroll", requestPaint, { passive: true });
  window.addEventListener("resize", requestPaint);
  window.addEventListener("pageshow", requestPaint);
  // Refresh the scroll range when an image loads or project details expand.
  new ResizeObserver(requestPaint).observe(document.body);
  requestPaint();
}
