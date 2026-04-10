const hre = require("hardhat");
const { ethers } = require("hardhat");

async function main() {
    try {
        await hre.run('compile');
        const [deployer, realtor, seller, buyer] = await ethers.getSigners();

        console.log("Contas disponíveis para deploy:");
        console.log("Deployer (Pagador do Gás):", deployer.address);
        console.log("Corretor (Realtor):", realtor.address);
        console.log("Vendedor (Seller): ", seller.address);
        console.log("Comprador (Buyer): ", buyer.address);
        console.log("--------------------------------------------------");

        const homeAddress = "123 Main Street";
        const zip = "10001";
        const city = "New York";
        const price = ethers.utils.parseEther("100");
        const realtorFee = ethers.utils.parseEther("5");

        console.log("Preparando o deploy de Transaction...");
        console.log("Iniciador do Deploy:", deployer.address);

        const Transaction = await ethers.getContractFactory("Transaction");
        const transaction = await Transaction.deploy(
            homeAddress,
            zip,
            city,
            realtorFee,
            price,
            realtor.address,
            seller.address,
            buyer.address
        );

        await transaction.deployed();
        console.log("\n✅ Contrato Transaction deployado com sucesso!");
        console.log("Endereço do Contrato:", transaction.address);
        console.log("--------------------------------------------------");
        console.log("Corretor (Realtor):", realtor.address);
        console.log("Vendedor (Seller): ", seller.address);
        console.log("Comprador (Buyer): ", buyer.address);
        console.log("--------------------------------------------------");
    } catch (error) {
        console.error("Error deploying contract:", error);
        process.exit(1);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error("Error in main execution:", error);
        process.exit(1);
    });