const { ethers } = require('ethers');
const TransactionABI = require('../abi/Transaction.json'); 
const config = require('../config/config');
require('dotenv').config();

const provider = new ethers.providers.JsonRpcProvider(process.env.RPC_URL);
const signer = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
const transactionContract = new ethers.Contract(
    process.env.CONTRACT_ADDRESS,
    TransactionABI.abi, 
    signer
);

module.exports = {
    getContractDetails: async (req, res) => {
        try {
            const state = await transactionContract.contractState();
            const price = await transactionContract.price();
            const homeAddress = await transactionContract.homeAddress();

            const states = [
                "WaitingSellerSignature", "WaitingBuyerSignature", 
                "WaitingRealtorReview", "WaitingFinalization", 
                "Finalized", "Rejected"
            ];

            res.status(200).json({
                success: true,
                data: {
                    address: homeAddress,
                    priceWei: price.toString(),
                    priceEther: ethers.utils.formatEther(price),
                    state: states[state]
                }
            });
        } catch (error) {
            console.error("Erro ao ler o contrato:", error);
            res.status(500).json({ success: false, message: error.message });
        }
    },

    sellerSignContract: async (req, res) => {
        try {
            const tx = await transactionContract.sellerSignContract();

            const receipt = await tx.wait();

            res.status(200).json({
                success: true,
                message: "Contrato assinado pelo vendedor com sucesso!",
                transactionHash: receipt.transactionHash
            });
        } catch (error) {
            console.error("Erro na transação de assinatura:", error);
            res.status(400).json({ success: false, message: error.message });
        }
    }
};