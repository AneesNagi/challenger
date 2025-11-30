import { ethers } from "hardhat"

async function main() {
  const [deployer] = await ethers.getSigners()

  console.log("Deploying contracts with the account:", deployer.address)
  console.log("Account balance:", (await ethers.provider.getBalance(deployer.address)).toString())

  // Deploy ChallengeEscrow
  const ChallengeEscrow = await ethers.getContractFactory("ChallengeEscrow")
  const escrow = await ChallengeEscrow.deploy()

  await escrow.waitForDeployment()

  const escrowAddress = await escrow.getAddress()
  console.log("ChallengeEscrow deployed to:", escrowAddress)

  // Transfer ownership if needed
  // await escrow.transferOwnership(newOwnerAddress)
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })

