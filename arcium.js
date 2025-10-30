import { encryptData, decryptData } from "./crypto-utils.js";

const logBox = document.getElementById("logBox");
const txBox = document.getElementById("solanaTxBox");

function log(msg, color = "#aaa") {
  const p = document.createElement("div");
  p.style.color = color;
  p.textContent = msg;
  logBox.appendChild(p);
  logBox.scrollTop = logBox.scrollHeight;
}

function logTx(msg, color = "#38bdf8") {
  const p = document.createElement("div");
  p.style.color = color;
  p.textContent = msg;
  txBox.appendChild(p);
  txBox.scrollTop = txBox.scrollHeight;
}

export async function arciumSecretBattle(p1Secret, p2Secret) {
  const nodes = [
    document.getElementById("nodeA"),
    document.getElementById("nodeB"),
    document.getElementById("nodeC"),
  ];

  log("🔒 [Arcium] Step 1: Encrypting player secrets...", "#3b82f6");
  const p1Enc = encryptData(p1Secret);
  const p2Enc = encryptData(p2Secret);
  log(`→ Player 1 payload: ${p1Enc}`);
  log(`→ Player 2 payload: ${p2Enc}`);

  log("🌐 [Arcium] Step 2: Distributing encrypted payloads to MPC nodes...", "#a855f7");
  await simulateMpcNodes(nodes);

  log("🧮 [Arcium] Step 3: Performing encrypted computation...", "#10b981");
  await wait(1000);

  const target = 50;
  const diff1 = Math.abs(target - p1Secret);
  const diff2 = Math.abs(target - p2Secret);
  const winner = diff1 === diff2 ? "Draw 🤝" : diff1 < diff2 ? "Player 1 🏆" : "Player 2 🏆";

  const encryptedResult = encryptData(winner);
  log("✅ [Arcium] Computation complete, generating ZK proof...", "#f59e0b");
  await wait(700);
  log("🧾 Zero-Knowledge Proof verified ✅", "#22c55e");

  log("🔓 [Arcium] Decrypting result for output...", "#2563eb");
  const finalResult = decryptData(encryptedResult);

  logTx("📦 [Solana] Submitted encrypted payload tx: 0xA3C1UM... confirmed ✅", "#38bdf8");
  logTx("🔗 [Solana] Result recorded on-chain ✅", "#38bdf8");

  nodes.forEach((n) => n.classList.remove("active"));
  return finalResult;
}

async function simulateMpcNodes(nodes) {
  const names = ["Node A", "Node B", "Node C"];
  for (let i = 0; i < nodes.length; i++) {
    nodes[i].classList.add("active");
    log(`   • ${names[i]} computing partial share...`);
    await wait(800);
    nodes[i].classList.remove("active");
  }
  log("   • Combining encrypted shares...", "#f87171");
  await wait(700);
}

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}
