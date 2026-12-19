"use strict";

// Feature 1: filter the service cards by category.
const category = document.getElementById("category");
const cards = document.querySelectorAll(".service");
const filterResult = document.getElementById("filter-result");

function filterServices() {
  let count = 0;
  cards.forEach(function (card) {
    const match = category.value === "all" ||
      card.dataset.category === category.value;
    card.hidden = !match;
    if (match) count += 1;
  });

  if (count === 0) {
    filterResult.textContent = "No services match this category. Choose a different category.";
  } else {
    filterResult.textContent = "Showing " + count + " of " + cards.length + " services.";
  }
}

category.addEventListener("change", filterServices);

// Feature 2: calculate a fictional estimate after checking the inputs.
const selectedPackage = document.getElementById("package");
const quantity = document.getElementById("quantity");
const result = document.getElementById("estimate-result");
const calculate = document.getElementById("calculate");

function calculateEstimate() {
  const price = Number(selectedPackage.value);
  const cars = Number(quantity.value);

  if (selectedPackage.value === "" || ![25, 60, 120, 180].includes(price)) {
    result.textContent = "Please choose a service first.";
    return;
  }
  if (quantity.value === "" || !Number.isInteger(cars) || cars < 1 || cars > 10) {
    result.textContent = "Enter a whole number of cars from 1 to 10.";
    return;
  }

  const total = price * cars;
  result.textContent = "Sample estimate: $" + total.toFixed(2) +
    " for " + cars + (cars === 1 ? " car." : " cars.") +
    " This is not an official quote.";
}

calculate.addEventListener("click", calculateEstimate);
