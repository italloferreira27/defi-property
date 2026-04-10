/** @type import('hardhat/config').HardhatUserConfig */
require("dotenv").config();
require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.5.0",

  networks: {
    hardhat: {
    },
    // amoy: {
    //   url: `${process.env.NODE_URL_AMOY}`,
    //   chainId: 80002, //testenet 
    //   accounts: [process.env.AMOY_PRIVATE_KEY01, process.env.AMOY_PRIVATE_KEY02, process.env.AMOY_PRIVATE_KEY03, process.env.AMOY_PRIVATE_KEY04]
    // },
  }
};
