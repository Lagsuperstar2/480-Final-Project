# 🚀 480 Final Project — Space Bank DApp

A decentralized banking application built on the Ethereum Sepolia testnet for COSC 480. Users can connect their crypto wallet, send and receive ETH, and interact with a smart contract — all through a space-themed frontend interface.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Technologies Used](#technologies-used)
- [Smart Contract](#smart-contract)
- [Frontend](#frontend)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)
- [How It Works](#how-it-works)
- [Screenshots](#screenshots)
- [Author](#author)

---

## Project Overview

This project demonstrates the full lifecycle of a decentralized application (DApp):

1. Writing a smart contract in **Solidity**
2. Deploying it to the **Ethereum Sepolia testnet** using **Hardhat**
3. Building a **space-themed frontend** that connects to the contract via **ethers.js**

The smart contract stores a message on the blockchain and allows it to be updated. The frontend provides a banking-style UI where users can log in, sign up, and simulate sending and receiving ETH.

---

## Technologies Used

| Tool | Purpose |
|------|---------|
| Solidity | Smart contract language |
| Hardhat | Ethereum development environment |
| ethers.js | Library to interact with the blockchain |
| Alchemy | Ethereum node provider (Sepolia testnet) |
| MetaMask | Browser wallet for signing transactions |
| Node.js | JavaScript runtime |
| dotenv | Environment variable management |
| HTML/CSS/JavaScript | Frontend interface |

---

## Smart Contract

The `HelloWorld.sol` contract is located in the `contracts/` folder. It:

- Stores a `message` string on-chain
- Emits an `UpdatedMessages` event whenever the message is changed
- Exposes an `update()` function to change the stored message

```solidity
// SPDX-License-Identifier: None
pragma solidity >=0.7.3;

contract HelloWorld {
   event UpdatedMessages(string oldStr, string newStr);
   string public message;

   constructor(string memory initMessage) {
      message = initMessage;
   }

   function update(string memory newMessage) public {
      string memory oldMsg = message;
      message = newMessage;
      emit UpdatedMessages(oldMsg, newMessage);
   }
}
```

**Deployed contract address (Sepolia):** `0xYourContractAddressHere`

You can verify it on [Sepolia Etherscan](https://sepolia.etherscan.io).

---

## Frontend

The frontend is a space-themed banking application with the following features:

- **Login / Sign Up** — Users can create an account or log in
- **Send ETH** — Simulate sending funds to another wallet address
- **Receive ETH** — View your wallet address to receive funds
- **Live contract interaction** — Reads and updates the smart contract message
- **Space theme** — Dark UI with galaxy aesthetics

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS version)
- [MetaMask](https://metamask.io) browser extension
- [Alchemy](https://dashboard.alchemy.com) account
- A small amount of Sepolia ETH (get it free from the [Google faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia))

---

### Step 1 — Install Node.js

1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS version** (recommended for most users)
3. Run the installer and follow the prompts
4. Verify the installation by opening your terminal and running:
```bash
node -v
npm -v
```
Both commands should return a version number.

---

### Step 2 — Install MetaMask

1. Go to [https://metamask.io](https://metamask.io) and click **Download**
2. Install the browser extension for Chrome, Firefox, or Brave
3. Open MetaMask and click **Create a new wallet**
4. Follow the setup steps and **save your Secret Recovery Phrase somewhere safe**
5. Once set up, click the network dropdown at the top and switch to **Sepolia Test Network**
   - If you don't see Sepolia: go to **Settings → Advanced → Show test networks → ON**

---

### Step 3 — Create an Alchemy Account

1. Go to [https://dashboard.alchemy.com](https://dashboard.alchemy.com) and sign up for free
2. Click **Apps → Create new app**
3. Name it anything (e.g. Hello World), select **Ethereum** as the chain
4. Click **Create app**, then open the app and go to the **Networks** tab
5. Find **Ethereum Sepolia** and copy the HTTPS URL — it looks like:
```
https://eth-sepolia.g.alchemy.com/v2/your-api-key
```
Save this for later.

---

### Step 4 — Get Free Sepolia ETH

You need fake ETH to pay for deploying the contract. It costs nothing.

1. Go to [https://cloud.google.com/application/web3/faucet/ethereum/sepolia](https://cloud.google.com/application/web3/faucet/ethereum/sepolia)
2. Sign in with a Google account
3. Copy your MetaMask wallet address (starts with `0x`) and paste it in
4. Click **Request ETH** — it arrives in 1–2 minutes
5. For more ETH, also visit [https://faucet.quicknode.com/ethereum/sepolia](https://faucet.quicknode.com/ethereum/sepolia)

---

### Step 5 — Clone & Set Up the Project

1. Clone the repository:
```bash
git clone https://github.com/Lagsuperstar2/480-Final-Project.git
cd 480-Final-Project
```

2. Install Hardhat:
```bash
npm install --save-dev hardhat@2.22.0 --legacy-peer-deps
```

3. Install dotenv:
```bash
npm install dotenv --save --legacy-peer-deps
```

4. Install ethers.js:
```bash
npm install --save-dev @nomiclabs/hardhat-ethers "ethers@^5.0.0" --legacy-peer-deps
```

Or install all dependencies at once:
```bash
npm install --legacy-peer-deps
```

---

### Step 6 — Set Up Environment Variables

1. Create a file called `.env` in the root of the project
2. Add the following:
```
API_URL = "https://eth-sepolia.g.alchemy.com/v2/your-api-key"
PRIVATE_KEY = "your-metamask-private-key"
```
3. Replace `your-api-key` with the Sepolia HTTPS URL from Alchemy
4. Replace `your-metamask-private-key` with your MetaMask private key:
   - Open MetaMask → click the three dots → **Account Details** → **Export Private Key**

> ⚠️ Never share your private key. Never commit `.env` to GitHub.

---

### Step 7 — Compile & Deploy

Compile the smart contract:
```bash
npx hardhat compile
```

Deploy to Sepolia:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

You should see:
```
Contract deployed to address: 0xYourContractAddressHere
```

Copy and save that address — you can verify it on [https://sepolia.etherscan.io](https://sepolia.etherscan.io).

---

## Environment Variables

Create a `.env` file in the root of the project (do **not** commit this file):

```
API_URL = "https://eth-sepolia.g.alchemy.com/v2/your-api-key"
PRIVATE_KEY = "your-metamask-private-key"
```

A `.env.example` file is included as a reference template.

---

## Deployment

The smart contract was deployed to the **Ethereum Sepolia testnet** using Hardhat and Alchemy.

**Deploy command:**
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

---

## How It Works

1. The user opens the app and connects their MetaMask wallet
2. The frontend uses **ethers.js** to connect to the Ethereum Sepolia network via Alchemy
3. Users can read the current on-chain message from the smart contract
4. Users can submit a new message, which triggers a transaction signed by their MetaMask wallet
5. Once confirmed on the blockchain, the message is updated and the `UpdatedMessages` event is emitted

---

## Author

**Lindsey** — COSC 480  
GitHub: [@Lagsuperstar2](https://github.com/Lagsuperstar2)