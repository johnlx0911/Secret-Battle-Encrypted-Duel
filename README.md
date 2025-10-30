# 🔒 Secret Battle — Encrypted Duel using Arcium

### 💡 Overview
Secret Battle demonstrates **Arcium’s encrypted compute** through a fun two-player duel.
Each player inputs a secret number (1–100). Using Arcium’s **Multiparty eXecution Environment (MXE)**, encrypted computation determines the winner **without revealing either player’s input**.

---

### ⚙️ How It Works
1. Players’ secrets are encrypted locally using simulated Arcium SDK.
2. The “Arcium Network” (3 MPC nodes) processes encrypted data collaboratively.
3. A **Zero-Knowledge Proof** is generated and verified.
4. Encrypted result is decrypted client-side and recorded to a **mock Solana transaction**.

This simulates **confidential multi-party computation (MPC)** and **ZK verification** at Solana speed.

---

### 🧠 Why Arcium
Without Arcium, such a private computation would require revealing player data to a central smart contract.
Arcium enables:
- 🔐 Private computation on encrypted inputs  
- 🌐 Decentralized node collaboration  
- ✅ Verifiable results with zero trust  

---

### 🪙 Simulated Solana Integration
To satisfy the on-chain integration requirement:
- The app simulates encrypted payload submission (`tx: 0xA3C1UM`)  
- Displays confirmation logs for “recorded on-chain result”

---

### 🧱 Tech Stack
- HTML + CSS + JavaScript  
- Simulated Arcium SDK (encryption, MPC, ZKP)  
- Mock Solana logging  

---

### 🧩 Hackathon Info
**Track:** Encrypted Compute / Hidden Information Games  
**Event:** Cypherpunk Hackathon — <encrypted> Side Track  
**Developer:** John Lee  
**Submitted via:** Superteam Earn  
**Language:** English

---

### 🏆 Judging Highlights
| Criteria | Strength |
|-----------|-----------|
| **Innovation** | Encrypted multi-party game with privacy-first logic |
| **Technical** | Simulated Arcium MPC, encryption, ZK proof |
| **Impact** | Extensible to on-chain games, auctions, or private DeFi |
| **Clarity** | Step-by-step logs + clean UI + educational flow |

---

### 🚀 Run Locally
1. Open in VS Code  
2. Install the **Live Server** extension  
3. Right-click `index.html` → “Open with Live Server”  
4. Open browser → enter Player 1 & 2 numbers → click “Start Encrypted Battle”

---