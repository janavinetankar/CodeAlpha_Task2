const display = document.getElementById("display");
const preview = document.getElementById("preview");
const historyList = document.getElementById("historyList");

// Load Saved History
historyList.innerHTML = localStorage.getItem("history") || "";

// Load Saved Theme
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

// Add Values
function appendValue(value) {
  display.value += value;
  showPreview();
}

// Clear Display
function clearDisplay() {
  display.value = "";
  preview.innerHTML = "";
}

// Delete Last Character
function deleteLast() {
  display.value = display.value.slice(0, -1);
  showPreview();
}

// Calculate Result
function calculate() {
  try {
    let expression = display.value;
    let result = eval(expression);

    let li = document.createElement("li");
    li.textContent = `${expression} = ${result}`;

    historyList.prepend(li);

    // Save History
    localStorage.setItem("history", historyList.innerHTML);

    display.value = result;
    preview.innerHTML = "";

  } catch {
    display.value = "Error";
  }
}

// Live Preview
function showPreview() {
  try {
    if (display.value !== "") {
      preview.innerHTML = "= " + eval(display.value);
    } else {
      preview.innerHTML = "";
    }
  } catch {
    preview.innerHTML = "";
  }
}

// Copy Result
function copyResult() {
  navigator.clipboard.writeText(display.value);
  alert("Result Copied!");
}

// Clear History
function clearHistory() {
  historyList.innerHTML = "";
  localStorage.removeItem("history");
}

// Theme Toggle
function toggleTheme() {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
}

// Keyboard Support
document.addEventListener("keydown", (e) => {

  if (
    (e.key >= "0" && e.key <= "9") ||
    ["+", "-", "*", "/", ".", "%"].includes(e.key)
  ) {
    appendValue(e.key);
  }

  else if (e.key === "Enter") {
    calculate();
  }

  else if (e.key === "Backspace") {
    deleteLast();
  }

  else if (e.key === "Escape") {
    clearDisplay();
  }
});