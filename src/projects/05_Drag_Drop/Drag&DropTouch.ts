function enableTouchDragAndDrop() {
  const ulBoxes = Array.from(document.querySelectorAll("ul"));
  const liItems = Array.from(document.querySelectorAll("li[draggable='true']"));

  let activeItem: HTMLLIElement | null = null;
  let floatingClone: HTMLElement | null = null;
  let offsetY = 0;
  let offsetX = 0;

  function cleanupDrag() {
    if (activeItem) {
      activeItem.classList.remove("opacity-30");
      activeItem = null;
    }
    if (floatingClone) {
      floatingClone.remove();
      floatingClone = null;
    }
    ulBoxes.forEach((ul) => ul.classList.remove("ring-2", "ring-teal-300"));
  }

  liItems.forEach((el) => {
    const li = el as HTMLLIElement;

    li.addEventListener("pointerdown", (e: PointerEvent) => {
      if (e.pointerType === "mouse") return;
      const target = e.target as HTMLElement;

      if (target.closest("button")) return;
      e.preventDefault();

      li.setPointerCapture(e.pointerId);

      const rect = li.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;

      activeItem = li;
      activeItem.classList.add("opacity-30");

      const clone = li.cloneNode(true) as HTMLElement;
      clone.style.position = "fixed";
      clone.style.left = `${rect.left}px`;
      clone.style.top = `${rect.top}px`;
      clone.style.width = `${rect.width}px`;
      clone.style.pointerEvents = "none";
      clone.style.zIndex = "50";
      clone.classList.add("shadow-xl", "scale-105");
      document.body.appendChild(clone);
      floatingClone = clone;
    });
    li.addEventListener("pointermove", (e: PointerEvent) => {
      if (!activeItem || !floatingClone || e.pointerType === "mouse") return;

      floatingClone.style.left = `${e.clientX - offsetX}px`;
      floatingClone.style.top = `${e.clientY - offsetY}px`;

      floatingClone.style.visibility = "hidden";
      const elementBelow = document.elementFromPoint(e.clientX, e.clientY);
      floatingClone.style.visibility = "visible";

      const hoveredUl = elementBelow?.closest("ul") ?? null;
      ulBoxes.forEach((ul) => {
        ul.classList.toggle("ring-2", ul === hoveredUl);
        ul.classList.toggle("ring-teal-300", ul === hoveredUl);
      });
    });

    function finishDrag(e: PointerEvent) {
      if (!activeItem || e.pointerType === "mouse") return;
      if (floatingClone) {
        floatingClone.style.visibility = "hidden";
      }
      const elementBelow = document.elementFromPoint(e.clientX, e.clientY);
      const targetUl = elementBelow?.closest("ul") as HTMLUListElement | null;

      if (targetUl) {
        targetUl.append(activeItem);
      }
      cleanupDrag();
    }

    li.addEventListener("pointerup", finishDrag);
    li.addEventListener("pointercancel", cleanupDrag);
  });
}

export default enableTouchDragAndDrop;
