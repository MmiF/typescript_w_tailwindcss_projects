import backHomeBtn from "../../utils/backHomeBtn";

document.addEventListener("DOMContentLoaded", () => {
  backHomeBtn();
  imageGallery();
});

function imageGallery(): void {
  const gallery = document.querySelector<HTMLElement>(".gallery");
  const leftBtn = document.querySelector<HTMLButtonElement>(".left-btn");
  const rightBtn = document.querySelector<HTMLButtonElement>(".right-btn");

  if (!gallery || !leftBtn || !rightBtn) return;

  function handleWheel(e: WheelEvent) {
    e.preventDefault();
    const scrollDelta: number = e.deltaY !== 0 ? e.deltaY : e.deltaX;
    const scrollMultiplier = 3;

    gallery?.scrollBy({
      left: scrollDelta * scrollMultiplier,
      behavior: "smooth",
    });
  }

  let scrollOffset = 430;

  leftBtn.addEventListener("click", () => {
    gallery.scrollBy({
      left: -scrollOffset,
      behavior: "smooth",
    });
  });

  rightBtn.addEventListener("click", () => {
    gallery.scrollBy({
      left: scrollOffset,
      behavior: "smooth",
    });
  });

  gallery.addEventListener("wheel", handleWheel);
}
