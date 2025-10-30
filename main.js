import { arciumSecretBattle } from "./arcium.js";

const resultDiv = document.getElementById("result");
const battleBtn = document.getElementById("battleBtn");
const logBox = document.getElementById("logBox");
const txBox = document.getElementById("solanaTxBox");

battleBtn.addEventListener("click", async () => {
  logBox.innerHTML = "";
  txBox.innerHTML = "";
  resultDiv.innerText = "";

  const p1 = parseInt(document.getElementById("p1").value);
  const p2 = parseInt(document.getElementById("p2").value);

  if (isNaN(p1) || isNaN(p2)) {
    alert("Both players must enter a secret number (1–100).");
    return;
  }

  resultDiv.innerText = "⚙️ Initiating Encrypted Duel...";
  const result = await arciumSecretBattle(p1, p2);
  resultDiv.innerHTML = `Result: <span class="highlight">${result}</span>`;
});
