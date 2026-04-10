const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transaction.controller');

// Rotas para interagir com o Smart Contract
router.get('/details', transactionController.getContractDetails);
router.post('/seller-sign', transactionController.sellerSignContract);

module.exports = router;