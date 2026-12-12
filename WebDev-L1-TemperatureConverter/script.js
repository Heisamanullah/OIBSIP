// ==========================================================
// Temperature Converter — script.js
// Converts between Celsius, Fahrenheit and Kelvin.
// ==========================================================

const form = document.getElementById("converterForm");
const input = document.getElementById("tempInput");
const errorMsg = document.getElementById("errorMsg");
const summary = document.getElementById("summary");

const resultBoxes = {
  C: document.getElementById("resC"),
  F: document.getElementById("resF"),
  K: document.getElementById("resK"),
};

const UNIT_SYMBOL = { C: "°C", F: "°F", K: "K" };
const UNIT_NAME = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };

// Absolute zero expressed in each unit
const ABSOLUTE_ZERO = { C: -273.15, F: -459.67, K: 0 };

// Accepts numbers like 12, -4, 3.5, .5, -0.25, 1e3 (no letters or stray symbols)
const NUMERIC_PATTERN = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/;

/** Convert any supported unit to Celsius. */
function toCelsius(value, unit) {
  switch (unit) {
    case "F": return (value - 32) * 5 / 9;
    case "K": return value - 273.15;
    default:  return value;
  }
}

/** Convert a Celsius value to all three units. */
function fromCelsius(c) {
  return {
    C: c,
    F: c * 9 / 5 + 32,
    K: c + 273.15,
  };
}

/** Round to 2 decimals and drop trailing zeros; avoid showing "-0". */
function format(n) {
  const rounded = Math.round(n * 100) / 100;
  return (Object.is(rounded, -0) ? 0 : rounded).toString();
}

function showError(message) {
  errorMsg.textContent = message;
  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
  clearResults();
}

function clearError() {
  errorMsg.textContent = "";
  input.classList.remove("invalid");
  input.removeAttribute("aria-invalid");
}

function clearResults() {
  Object.values(resultBoxes).forEach((box) => {
    box.classList.remove("source");
    box.querySelector(".result-value").textContent = "—";
  });
  summary.textContent = "";
}

function getSelectedUnit() {
  return form.querySelector('input[name="unit"]:checked').value;
}

function convert() {
  const raw = input.value.trim();
  const unit = getSelectedUnit();

  // 1. Empty input
  if (raw === "") {
    showError("Please enter a temperature value.");
    return;
  }

  // 2. Non-numeric input
  if (!NUMERIC_PATTERN.test(raw)) {
    showError(`"${raw}" is not a valid number. Use digits only, e.g. 25 or -12.5.`);
    return;
  }

  const value = parseFloat(raw);

  // 3. Below absolute zero — physically impossible
  if (value < ABSOLUTE_ZERO[unit]) {
    showError(
      `${format(value)} ${UNIT_SYMBOL[unit]} is below absolute zero ` +
      `(${ABSOLUTE_ZERO[unit]} ${UNIT_SYMBOL[unit]}). Nothing can be colder than that!`
    );
    return;
  }

  clearError();

  const results = fromCelsius(toCelsius(value, unit));

  // Show all three units at once; dim the one the user typed in
  for (const key of Object.keys(resultBoxes)) {
    const box = resultBoxes[key];
    box.querySelector(".result-value").textContent = `${format(results[key])} ${UNIT_SYMBOL[key]}`;
    box.classList.toggle("source", key === unit);
  }

  const others = Object.keys(results).filter((k) => k !== unit);
  summary.textContent =
    `${format(value)} ${UNIT_SYMBOL[unit]} (${UNIT_NAME[unit]}) = ` +
    others.map((k) => `${format(results[k])} ${UNIT_SYMBOL[k]}`).join(" = ");
}

// Convert button (form submit also fires when Enter is pressed)
form.addEventListener("submit", (event) => {
  event.preventDefault();
  convert();
});

// Clear the error as soon as the user starts fixing their input
input.addEventListener("input", () => {
  if (errorMsg.textContent) clearError();
});
