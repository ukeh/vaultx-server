# VaultX Server

Backend server for interacting with the **VaultXToken (VTX)** smart contract using Node.js, Hardhat, and ethers.js.

## Requirements

* Node.js
* npm
* Hardhat

## Environment Variables

Create a `.env` file in the project root:

```env
# Development

NODE_ENV=development
PORT=3000
RPC_URL=http://127.0.0.1:8545
```

### Environment Variable Description

| Variable   | Description                               |
| ---------- | ----------------------------------------- |
| `NODE_ENV` | Application environment                   |
| `PORT`     | Port on which the Node.js server runs     |
| `RPC_URL`  | RPC endpoint of the Hardhat local network |


## Installation

Install the project dependencies:

```bash
npm install
```

## Compile Contracts

Compile the Solidity smart contracts:

```bash
npx hardhat compile
```

## Start Hardhat Local Network

Open a **separate terminal** and start the local Hardhat blockchain:

```bash
npx hardhat node
```

Keep this terminal running.

## Deploy VaultXToken

Open a **new terminal** and deploy the `VaultXToken` contract to the local Hardhat network:

```bash
npx hardhat run ./hardhat/scripts/deploy.js --network localhost
```

The deployment script will save the deployed contract information to:

```text
hardhat/deployments/vaultXToken.json
```

This file contains information such as:

* Contract address
* Deployer address
* Chain ID
* Network
* Deployment timestamp

## Start the Server

Start the Node.js server:

```bash
npm start
```

The server will run on:

```text
http://localhost:3000
```

## Check VaultX Token Status

Open the following URL in your browser:

```text
http://localhost:3000/vaultx-token/status
```

The API returns information about the deployed VaultXToken contract, including:

* Token name
* Token symbol
* Total supply
* Minting status
* Owner address


## Project Workflow

Run the following steps in order:

### Terminal 1

```bash
npm install
npx hardhat compile
```

### Terminal 2

```bash
npx hardhat node
```

### Terminal 3

```bash
npx hardhat run ./hardhat/scripts/deploy.js --network localhost
```

### Terminal 4

```bash
npm start
```

Then open:

```text
http://localhost:3000/vaultx-token/status
```

> **Note:** Keep the Hardhat node running while using the application. Restarting the Hardhat node resets the local blockchain, so the previously deployed contract will no longer exist on the new instance.
