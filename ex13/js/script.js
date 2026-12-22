"use strict";

const hourDigits = document.querySelector("#gio");
const minuteDigits = document.querySelector("#phut");
const secondDigits = document.querySelector("#giay");
const readableTime = document.querySelector("#thoi-gian-doc");
const greeting = document.querySelector("#loi-chao");

function renderPair(container, value) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;

  container.replaceChildren(
    createDigit(tens),
    createDigit(ones)
  );
}

function createDigit(digit) {
  const image = document.createElement("img");
  image.className = "chu-so";
  image.src = `images/${digit}.gif`;
  image.alt = "";
  return image;
}

function getGreeting(hour) {
  if (hour < 12) {
    return "Chào buổi sáng";
  }

  if (hour < 18) {
    return "Chào buổi chiều";
  }

  return "Chào buổi tối";
}

function capNhat() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();

  renderPair(hourDigits, hour);
  renderPair(minuteDigits, minute);
  renderPair(secondDigits, second);
  readableTime.textContent = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}`;
  greeting.textContent = getGreeting(hour);
}

capNhat();
window.setInterval(capNhat, 1000);
