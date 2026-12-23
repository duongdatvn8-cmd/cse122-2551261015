"use strict";

const form = document.querySelector("#form-dang-ky");
const fullNameInput = document.querySelector("#ho-ten");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#mat-khau");
const confirmationInput = document.querySelector("#xac-nhan");
const resultOutput = document.querySelector("#ket-qua");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let hasSubmitted = false;

const fields = [
  {
    input: fullNameInput,
    message: document.querySelector("#loi-ho-ten"),
    validate: (value) => value.trim().length >= 2 ? "" : "Vui lòng nhập họ tên (ít nhất 2 ký tự)."
  },
  {
    input: emailInput,
    message: document.querySelector("#loi-email"),
    validate: (value) => emailPattern.test(value.trim()) ? "" : "Email không hợp lệ (cần có tên miền)."
  },
  {
    input: passwordInput,
    message: document.querySelector("#loi-mat-khau"),
    validate: (value) => value.length >= 6 ? "" : "Mật khẩu phải có ít nhất 6 ký tự."
  },
  {
    input: confirmationInput,
    message: document.querySelector("#loi-xac-nhan"),
    validate: (value) => value.length > 0 && value === passwordInput.value
      ? ""
      : "Mật khẩu xác nhận phải khớp với mật khẩu ở trên."
  }
];

function validateField(field) {
  const error = field.validate(field.input.value);
  const isValid = error === "";

  field.input.classList.toggle("loi", !isValid);
  field.input.classList.toggle("ok", isValid);
  field.input.setAttribute("aria-invalid", String(!isValid));
  field.message.classList.toggle("loi", !isValid);
  field.message.classList.toggle("ok", isValid);
  field.message.textContent = isValid ? "✓ Hợp lệ." : `✗ ${error}`;

  return isValid;
}

function validateForm() {
  const results = fields.map(validateField);
  return results.every(Boolean);
}

for (const field of fields) {
  field.input.addEventListener("input", () => {
    resultOutput.textContent = "";
    if (hasSubmitted || field.input.value.length > 0) {
      validateField(field);
    }

    if (field.input === passwordInput && (confirmationInput.value || hasSubmitted)) {
      validateField(fields[3]);
    }
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  hasSubmitted = true;
  resultOutput.textContent = "";

  if (!validateForm()) {
    const firstInvalid = fields.find((field) => field.input.getAttribute("aria-invalid") === "true");
    firstInvalid.input.focus();
    return;
  }

  resultOutput.textContent = "Đăng ký thành công. Tất cả thông tin đều hợp lệ.";
});
