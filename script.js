"use strict";

const form = document.querySelector(".form");
const emailInput = form.querySelector(".form__input");
const error = form.querySelector(".form__error");
const submitBtn = form.querySelector(".form__submit");
const success = document.querySelector(".success");
const dismiss = document.getElementById("dismiss");

const emailRegex =
  /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;

function validateEmail(value) {
  return emailRegex.test(value.trim());
}

function updateState() {
  const value = emailInput.value.trim();
  const isValid = validateEmail(value);

  if (!value) {
    error.style.display = "none";
    emailInput.classList.remove("error");
    submitBtn.disabled = true;
  } else if (!isValid) {
    error.style.display = "block";
    emailInput.classList.add("error");
    submitBtn.disabled = true;
  } else {
    error.style.display = "none";
    emailInput.classList.remove("error");
    submitBtn.disabled = false;
  }
}

emailInput.addEventListener("input", updateState);

form.addEventListener("submit", (e) => {
  const value = emailInput.value.trim();

  if (!validateEmail(value)) {
    e.preventDefault();
    updateState();
  } else {
    e.preventDefault();
    form.style.display = "none";
    success.style.display = "block";
  }
});

dismiss.addEventListener("click", function () {
  success.style.display = "none";
});

updateState();
