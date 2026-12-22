"use strict";

const form = document.querySelector("#form-lich");
const dayInput = document.querySelector("#ngay");
const monthInput = document.querySelector("#thang");
const yearInput = document.querySelector("#nam");
const yearOutput = document.querySelector("#nam-hien-thi");
const monthOutput = document.querySelector("#thang-hien-thi");
const dayOutput = document.querySelector("#ngay-hien-thi");
const weekdayOutput = document.querySelector("#thu-hien-thi");
const greetingOutput = document.querySelector("#loi-chao");
const messageOutput = document.querySelector("#thong-bao");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long"
});

function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}

function getDaysInMonth(year, month) {
  const daysPerMonth = [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return daysPerMonth[month - 1];
}

function getGreeting(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }

  if (hour < 18) {
    return "Chào buổi chiều!";
  }

  return "Chào buổi tối!";
}

function capitalize(text) {
  return text.charAt(0).toLocaleUpperCase("vi-VN") + text.slice(1);
}

function updateCalendar(day, month, year) {
  const date = new Date(year, month - 1, day);
  if (year < 100) {
    date.setFullYear(year);
  }
  date.setHours(12, 0, 0, 0);

  yearOutput.textContent = String(year);
  monthOutput.textContent = `Tháng ${month}`;
  dayOutput.textContent = String(day);
  weekdayOutput.textContent = capitalize(weekdayFormatter.format(date));
  greetingOutput.textContent = getGreeting(new Date().getHours());
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)
    || month < 1 || month > 12 || year < 1 || year > 9999
    || day < 1 || day > getDaysInMonth(year, month)) {
    messageOutput.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.";
    return;
  }

  messageOutput.textContent = "";
  updateCalendar(day, month, year);
});

updateCalendar(Number(dayInput.value), Number(monthInput.value), Number(yearInput.value));
