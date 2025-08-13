const hre = require("hardhat");
const fs = require("fs");

async function main() {
  const numberOfDeployments = 3; // change to however many you want

  for (let i = 1; i <= numberOfDeployments; i++) {
    const contractName = `SimpleStorage_${Date.now()}_${i}`; // unique name
    const fileName = `contracts/${contractName}.sol`;

    // Create a new unique contract file
    const contractCode = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract ${contractName} {
    uint256 public storedData;

    constructor(uint256 _value) {
        storedData = _value;
    }

    function set(uint256 _value) public {
        storedData = _value;
    }

    function get() public view returns (uint256) {
        return storedData;
    }
}`;
    fs.writeFileSync(fileName, contractCode);

    // Deploy
    const initialValue = Math.floor(Math.random() * 1000);
    console.log(`🚀 Deploying ${contractName} with initial value ${initialValue}...`);
    const Contract = await hre.ethers.getContractFactory(contractName);
    const contract = await Contract.deploy(initialValue);
    await contract.deployed();
    console.log(`✅ ${contractName} deployed at: ${contract.address}`);

    // Auto verify
    console.log(`🔍 Verifying ${contractName}...`);
    try {
      await hre.run("verify:verify", {
        address: contract.address,
        constructorArguments: [initialValue]
      });
      console.log(`✅ Verified: ${contractName}\n`);
    } catch (err) {
      console.log(`❌ Verification failed for ${contractName}:`, err.message);
    }
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
