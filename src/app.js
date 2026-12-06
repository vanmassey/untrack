import { cleanText } from "./clean.js";

const input = document.querySelector("#input");
const output = document.querySelector("#output");
const cleanButton = document.querySelector("#clean");
const copyButton = document.querySelector("#copy");
const clearButton = document.querySelector("#clear");
const status = document.querySelector("#status");

cleanButton.addEventListener("click", () => {
  if (!input.value.trim()) {
    status.textContent = "Paste some text or links first.";
    output.value = "";
    copyButton.disabled = true;
    return;
  }
  output.value = cleanText(input.value);
  copyButton.disabled = !output.value;
  const count = countChangedLinks(input.value, output.value);
  status.textContent = count ? `${count} link${count === 1 ? "" : "s"} cleaned. Nothing was uploaded.` : "No tracking parameters found. Nothing was uploaded.";
});

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = "Copied to clipboard.";
  } catch {
    output.focus();
    output.select();
    status.textContent = "Select the text and copy it.";
  }
});

clearButton.addEventListener("click", () => {
  input.value = "";
  output.value = "";
  copyButton.disabled = true;
  status.textContent = "Nothing is uploaded or saved.";
  input.focus();
});

function countChangedLinks(before, after) {
  const urls = before.match(/https?:\/\/[^\s<>"']+/gi) ?? [];
  return urls.filter((url) => cleanText(url) !== url).length;
}
