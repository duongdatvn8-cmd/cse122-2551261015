"use strict";

const dataElement = document.querySelector("#du-lieu-ky-quan");
const wonders = JSON.parse(dataElement.textContent);
const wonderGrid = document.querySelector("#luoi-ky-quan");

for (const wonder of wonders) {
  const card = document.createElement("article");
  card.className = "the-ky-quan";

  if (wonder.image) {
    const image = document.createElement("img");
    image.src = wonder.image;
    image.alt = wonder.name;
    image.loading = "lazy";
    card.append(image);
  }

  const content = document.createElement("div");
  content.className = "noi-dung-the";

  const title = document.createElement("h2");
  title.textContent = wonder.name;

  const description = document.createElement("p");
  description.textContent = wonder.description;

  const location = document.createElement("p");
  location.className = "dia-diem";
  location.textContent = wonder.location;

  content.append(title, description, location);
  card.append(content);
  wonderGrid.append(card);
}
