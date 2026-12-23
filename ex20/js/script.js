"use strict";

const image = document.querySelector("#anh-thu-nghiem");
const effectButtons = document.querySelectorAll(".nut-hieu-ung");
const currentEffect = document.querySelector("#hieu-ung-hien-tai");

for (const button of effectButtons) {
  button.addEventListener("click", () => {
    const effect = button.dataset.effect;
    image.className = `anh-thu-nghiem ${effect}`;

    for (const otherButton of effectButtons) {
      const isActive = otherButton === button;
      otherButton.classList.toggle("active", isActive);
      otherButton.setAttribute("aria-pressed", String(isActive));
    }

    currentEffect.textContent = `Hiệu ứng hiện tại: ${button.textContent}`;
  });
}
