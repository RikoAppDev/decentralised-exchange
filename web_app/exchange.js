// =================== FIIT DEX Project =================== //
//        @authors:           //
// ========================================================= //

// Authors: Adam Najajreh, Frederik Duvač

// Set up Ethers.js
const provider = new ethers.providers.JsonRpcProvider("http://localhost:8545");
var defaultAccount;

const exchange_name = "KEXchange";

const token_name = "decentralizovany KEX";
const token_symbol = "deKEX";
const scale = BigInt(10 ** 18);

// =============================================================================
//                          ABIs: Paste Your ABIs Here
// =============================================================================

// TODO: Paste your token and exchange contract ABIs in abi.js!

// TODO: Paste your token contract address here:
const token_address = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
const token_abi = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "owner",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "spender",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "value",
        "type": "uint256"
      }
    ],
    "name": "Approval",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "previousOwner",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "OwnershipTransferred",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "from",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "value",
        "type": "uint256"
      }
    ],
    "name": "Transfer",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "owner",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      }
    ],
    "name": "allowance",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "approve",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "account",
        "type": "address"
      }
    ],
    "name": "balanceOf",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "decimals",
    "outputs": [
      {
        "internalType": "uint8",
        "name": "",
        "type": "uint8"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "subtractedValue",
        "type": "uint256"
      }
    ],
    "name": "decreaseAllowance",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "disable_mint",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "spender",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "addedValue",
        "type": "uint256"
      }
    ],
    "name": "increaseAllowance",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "mint",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "name",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "renounceOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "symbol",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalSupply",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "transfer",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "from",
        "type": "address"
      },
      {
        "internalType": "address",
        "name": "to",
        "type": "address"
      },
      {
        "internalType": "uint256",
        "name": "amount",
        "type": "uint256"
      }
    ],
    "name": "transferFrom",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "transferOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];
const token_contract = new ethers.Contract(token_address, token_abi, provider.getSigner());

// TODO: Paste your exchange address here
const exchange_abi = [
  {
    "inputs": [],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "provider",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amountETH",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amountTokens",
        "type": "uint256"
      }
    ],
    "name": "LiquidityAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "provider",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amountETH",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "amountTokens",
        "type": "uint256"
      }
    ],
    "name": "LiquidityRemoved",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "previousOwner",
        "type": "address"
      },
      {
        "indexed": true,
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "OwnershipTransferred",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "internalType": "address",
        "name": "user",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "ethInput",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "tokenInput",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "ethOutput",
        "type": "uint256"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "tokenOutput",
        "type": "uint256"
      }
    ],
    "name": "Swap",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "max_exchange_rate",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "min_exchange_rate",
        "type": "uint256"
      }
    ],
    "name": "addLiquidity",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "amountTokens",
        "type": "uint256"
      }
    ],
    "name": "createPool",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "exchange_name",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getSwapFee",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "owner",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "max_exchange_rate",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "min_exchange_rate",
        "type": "uint256"
      }
    ],
    "name": "removeAllLiquidity",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "amountETH",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "max_exchange_rate",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "min_exchange_rate",
        "type": "uint256"
      }
    ],
    "name": "removeLiquidity",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "renounceOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "max_exchange_rate",
        "type": "uint256"
      }
    ],
    "name": "swapETHForTokens",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "amountTokens",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "max_exchange_rate",
        "type": "uint256"
      }
    ],
    "name": "swapTokensForETH",
    "outputs": [],
    "stateMutability": "payable",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "token",
    "outputs": [
      {
        "internalType": "contract Token",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalLiquidityShares",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "newOwner",
        "type": "address"
      }
    ],
    "name": "transferOwnership",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];
const exchange_address = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
const exchange_contract = new ethers.Contract(exchange_address, exchange_abi, provider.getSigner());

// =============================================================================
//                              Provided Functions
// =============================================================================
// Reading and understanding these should help you implement the above

/*** INIT ***/
async function init() {
  var poolState = await getPoolState();
  console.log("starting init");
  if (poolState["token_liquidity"] === 0 && poolState["eth_liquidity"] === 0) {
    // Call mint twice to make sure mint can be called mutliple times prior to disable_mint
    const total_supply = 100000;
    await token_contract.connect(provider.getSigner(defaultAccount)).mint(total_supply / 2);
    await token_contract.connect(provider.getSigner(defaultAccount)).mint(total_supply / 2);
    await token_contract.connect(provider.getSigner(defaultAccount)).disable_mint();
    await token_contract.connect(provider.getSigner(defaultAccount)).approve(exchange_address, total_supply);
    // initialize pool with equal amounts of ETH and tokens, so exchange rate begins as 1:1
    await exchange_contract
      .connect(provider.getSigner(defaultAccount))
      .createPool(5000, { value: ethers.utils.parseUnits("5000", "wei") });

    console.log("init finished");

    // All accounts start with 0 of your tokens. Thus, be sure to swap before adding liquidity.
  }
}

async function getPoolState() {
  // read pool balance for each type of liquidity:
  let liquidity_tokens = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(exchange_address);
  let liquidity_eth = await provider.getBalance(exchange_address);
  return {
    token_liquidity: Number(liquidity_tokens),
    eth_liquidity: Number(liquidity_eth),
    token_eth_rate: Number(liquidity_tokens) / Number(liquidity_eth),
    eth_token_rate: Number(liquidity_eth) / Number(liquidity_tokens),
  };
}

// ============================================================
//                    FUNCTIONS TO IMPLEMENT
// ============================================================

// Note: maxSlippagePct will be passed in as an int out of 100.
// Be sure to divide by 100 for your calculations.

/*** ADD LIQUIDITY ***/
async function addLiquidity(amountEth, maxSlippagePct) {
  try {
    // get current pool state to extract token/ETH ratio
    const poolState = await getPoolState();
    let ethRatio = poolState.token_eth_rate;
    const amountToken = Math.floor(amountEth * ethRatio);
    // convert ETH ration to integers
    // example: 1.234567 => 1234567
    ethRatio = BigInt(Math.floor(ethRatio * 1000000));

    // convert max and min slippage to a multiplier
    // example: 4% => 104 as big int
    let maxSlippage = BigInt(100 + Number(maxSlippagePct));
    let minSlippage = BigInt(100 - Number(maxSlippagePct));
    // calculate max exchange splippage rate (for min the same)
    // maxSlippage = tokenRatio * maxSlippage * scale (1e18 precision)
    // devide by 100 and 1000000 (becouse we multiplied tokenRatio)
    maxSlippage = (ethRatio * maxSlippage * scale) / (BigInt(100) * BigInt(1000000));
    minSlippage = (ethRatio * minSlippage * scale) / (BigInt(100) * BigInt(1000000));

    const approve = await token_contract
      .connect(provider.getSigner(defaultAccount))
      .approve(exchange_contract.address, parseInt(amountToken));
    await approve.wait();

    const tx = await exchange_contract
      .connect(provider.getSigner(defaultAccount))
      .addLiquidity(maxSlippage, minSlippage, { value: parseInt(amountEth) });
    await tx.wait();
    console.log("addLiquidity finished: ", amountEth, maxSlippagePct);
  } catch (error) {
    throw error;
  }
}

/*** REMOVE LIQUIDITY ***/
async function removeLiquidity(amountEth, maxSlippagePct) {
  try {
    // get current pool state to extract token/ETH ratio
    const poolState = await getPoolState();
    let ethRatio = poolState.token_eth_rate;

    // convert ETH ration to integers
    ethRatio = BigInt(Math.floor(ethRatio * 1000000));
    let maxSlippage = BigInt(100 + Number(maxSlippagePct));
    let minSlippage = BigInt(100 - Number(maxSlippagePct));
    // calculate exchange splippage rates
    let max_exchange_rate = (ethRatio * maxSlippage * scale) / (BigInt(100) * BigInt(1000000));
    let min_exchange_rate = (ethRatio * minSlippage * scale) / (BigInt(100) * BigInt(1000000));

    const tx = await exchange_contract
      .connect(provider.getSigner(defaultAccount))
      .removeLiquidity(parseInt(amountEth), max_exchange_rate, min_exchange_rate);
    await tx.wait();
    console.log("removeLiquidity finished: ", amountEth, maxSlippagePct);
  } catch (error) {
    throw error;
  }
}

async function removeAllLiquidity(maxSlippagePct) {
  try {
    // get current pool state to extract token/ETH ratio
    const poolState = await getPoolState();
    let ethRatio = poolState.token_eth_rate;

    ethRatio = BigInt(Math.floor(ethRatio * 1000000));
    let maxSlippage = BigInt(100 + Number(maxSlippagePct));
    let minSlippage = BigInt(100 - Number(maxSlippagePct));
    // calculate exchange splippage rates
    let max_exchange_rate = (ethRatio * maxSlippage * scale) / (BigInt(100) * BigInt(1000000));
    let min_exchange_rate = (ethRatio * minSlippage * scale) / (BigInt(100) * BigInt(1000000));

    const tx = await exchange_contract
      .connect(provider.getSigner(defaultAccount))
      .removeAllLiquidity(max_exchange_rate, min_exchange_rate);
    await tx.wait();
    console.log("removeAllLiquidity finished:", maxSlippagePct);
  } catch (error) {
    throw error;
  }
}

async function swapTokensForETH(amountToken, maxSlippagePct) {
  try {
    const approve = await token_contract
      .connect(provider.getSigner(defaultAccount))
      .approve(exchange_contract.address, parseInt(amountToken));
    await approve.wait();

    // get current pool state to extract ETh/token ratio
    const poolState = await getPoolState();
    let tokenRatio = poolState.token_eth_rate;

    // convert token ration to integers
    // example: 1.234567 => 1234567
    tokenRatio = BigInt(Math.floor(tokenRatio * 1000000));
    // convert max slippage to a multiplier
    // example: 4% => 104 as big int
    let maxSlippage = BigInt(100 + Number(maxSlippagePct));
    // calculate max exchange splippage rate
    // maxSlippage = tokenRatio * maxSlippage * scale (1e18 precision)
    // devide by 100 and 1000000 (becouse we multiplied tokenRatio)
    maxSlippage = (tokenRatio * maxSlippage * scale) / (BigInt(100) * BigInt(1000000));

    const tx = await exchange_contract
      .connect(provider.getSigner(defaultAccount))
      .swapTokensForETH(parseInt(amountToken), maxSlippage);
    await tx.wait();
    console.log("swapTokensForETH finished: ", amountToken, maxSlippagePct);
  } catch (error) {
    throw error;
  }
}

async function swapETHForTokens(amountEth, maxSlippagePct) {
  try {
    // get current pool state to extract token/ETH ratio
    const poolState = await getPoolState();
    let ethRatio = poolState.token_eth_rate;

    // convert ETH ration to integers
    // example: 1.234567 => 1234567
    ethRatio = BigInt(Math.floor(ethRatio * 1000000));
    // convert max slippage to a multiplier
    // example: 4% => 104 as big int
    let maxSlippage = BigInt(100 + Number(maxSlippagePct));
    // calculate max exchange splippage rate
    // maxSlippage = ethRatio * maxSlippage * scale (1e18 precision)
    // devide by 100 and 1000000 (becouse we multiplied ethRatio)
    maxSlippage = (ethRatio * maxSlippage * scale) / (BigInt(100) * BigInt(1000000));

    // execute exchange
    const tx = await exchange_contract
      .connect(provider.getSigner(defaultAccount))
      .swapETHForTokens(maxSlippage, { value: parseInt(amountEth) });

    await tx.wait();
    console.log("swapETHForTokens finished: ", amountEth, maxSlippagePct);
  } catch (error) {
    throw error;
  }
}

// ============================================================
//                    HELPER FUNCTIONS
// ============================================================

async function updateUiValues() {
  try {
    // Get raw balances
    const ethBalance = await provider.getBalance(defaultAccount);
    const tokenBalance = await token_contract.balanceOf(defaultAccount);

    console.log("Raw balances from contracts:", {
      accout: defaultAccount.toString(),
      ethBalance: ethBalance.toString(),
      tokenBalance: tokenBalance.toString(),
    });

    // Display raw values without any conversion
    $("#eth-balance").text(` ${ethers.utils.formatEther(ethBalance)} ETH`);
    $("#token-balance").text(` ${ethers.utils.formatUnits(tokenBalance, 18)} ${token_symbol}`);

    // fill in UI with current exchange rate:
    getPoolState().then((poolState) => {
      $("#eth-token-rate-display").html("1 ETH = " + poolState["token_eth_rate"] + " " + token_symbol);
      $("#token-eth-rate-display").html("1 " + token_symbol + " = " + poolState["eth_token_rate"] + " ETH");

      $("#token-reserves").html(ethers.utils.formatUnits(poolState["token_liquidity"], 18) + " " + token_symbol);
      $("#eth-reserves").html(ethers.utils.formatEther(poolState["eth_liquidity"]) + " ETH");
    });

  } catch (error) {
    console.error("Error updating balances:", error);
  }
}

// =============================================================================
//                                      UI
// =============================================================================

// This sets the default account on load and displays the total owed to that
// account.
provider.listAccounts().then((response) => {
  defaultAccount = response[0];
  // Initialize the exchange
  init().then(() => {
    // Set up event listeners after initialization
    setupEventListeners();

    // Update the displayed balances
    updateUiValues();
  });
});

// Allows switching between accounts in 'My Account'
provider.listAccounts().then((response) => {
  var opts = response.map(function (a) {
    return '<option value="' + a.toLowerCase() + '">' + a.toLowerCase() + "</option>";
  });
  $(".account").html(opts);
});

$("#myaccount").on("change", function () {
  defaultAccount = $(this).val();
  updateUiValues(); // Immediately refresh rates and balances for the selected account
});

$("#swap-eth").click(function () {
  defaultAccount = $("#myaccount").val(); //sets the default account
  swapETHForTokens($("#amt-to-swap").val(), $("#max-slippage-swap").val()).then((response) => {
    updateUiValues(); // Immediately refresh rates and balances for the selected account
  });
});

// This runs the 'swapTokensForETH' function when you click the button
$("#swap-token").click(function () {
  defaultAccount = $("#myaccount").val(); //sets the default account
  swapTokensForETH($("#amt-to-swap").val(), $("#max-slippage-swap").val()).then((response) => {
    updateUiValues(); // Immediately refresh rates and balances for the selected account
  });
});

// This runs the 'addLiquidity' function when you click the button
$("#add-liquidity").click(function () {
  console.log("Account: ", $("#myaccount").val());
  defaultAccount = $("#myaccount").val(); //sets the default account
  addLiquidity($("#amt-eth").val(), $("#max-slippage-liquid").val()).then((response) => {
    updateUiValues(); // Immediately refresh rates and balances for the selected account
  });
});

// This runs the 'removeLiquidity' function when you click the button
$("#remove-liquidity").click(function () {
  defaultAccount = $("#myaccount").val(); //sets the default account
  removeLiquidity($("#amt-eth").val(), $("#max-slippage-liquid").val()).then((response) => {
    updateUiValues(); // Immediately refresh rates and balances for the selected account
  });
});

// This runs the 'removeAllLiquidity' function when you click the button
$("#remove-all-liquidity").click(function () {
  defaultAccount = $("#myaccount").val(); //sets the default account
  removeAllLiquidity($("#max-slippage-liquid").val()).then((response) => {
    updateUiValues(); // Immediately refresh rates and balances for the selected account
  });
});

$("#swap-eth").html("Swap ETH (wei) for " + token_symbol + " (wei)");

$("#swap-token").html("Swap " + token_symbol + " (wei) for ETH (wei)");

$("#title").html(exchange_name);

// This is a log function, provided if you want to display things to the page instead of the JavaScript console
// Pass in a discription of what you're printing, and then the object to print
function log(description, obj) {
  $("#log").html($("#log").html() + description + ": " + JSON.stringify(obj, null, 2) + "\n\n");
}

// =============================================================================
//                           EVENT LISTENERS
// =============================================================================

// Function to show notification
function showNotification(message) {
  const popup = document.getElementById("notification-popup");
  const messageElement = document.getElementById("notification-message");

  messageElement.textContent = message;
  popup.classList.add("show");

  // Hide after 5 seconds
  setTimeout(() => {
    popup.classList.remove("show");
  }, 5000);
}

// Set up event listeners for the exchange contract
function setupEventListeners() {
  // Define the events you want to listen to
  // You'll need to add these events to your Solidity contract first

  // Example for a LiquidityAdded event
  exchange_contract.on("LiquidityAdded", (provider, ethAmount, tokenAmount) => {
    const ethValue = ethers.utils.formatEther(ethAmount);
    const tokenValue = ethers.utils.formatUnits(tokenAmount, 18); // Assuming 18 decimals
    showNotification(
      `${provider.substring(0, 6)}...${provider.substring(38)} added ${ethValue} ETH and ${tokenValue} ${token_symbol}`
    );
    console.log("LiquidityAdded event:", provider, ethValue, tokenValue);
  });

  // Example for a LiquidityRemoved event
  exchange_contract.on("LiquidityRemoved", (provider, ethAmount, tokenAmount) => {
    const ethValue = ethers.utils.formatEther(ethAmount);
    const tokenValue = ethers.utils.formatUnits(tokenAmount, 18); // Assuming 18 decimals
    showNotification(
      `${provider.substring(0, 6)}...${provider.substring(
        38
      )} removed ${ethValue} ETH and ${tokenValue} ${token_symbol}`
    );
    console.log("LiquidityRemoved event:", provider, ethValue, tokenValue);
  });

  // Example for a Swap event
  exchange_contract.on("Swap", (user, ethInput, tokenInput, ethOutput, tokenOutput) => {
    let message = "";
    if (ethInput.gt(0) && tokenOutput.gt(0)) {
      const ethValue = ethers.utils.formatEther(ethInput);
      const tokenValue = ethers.utils.formatUnits(tokenOutput, 18);
      message = `${user.substring(0, 6)}...${user.substring(
        38
      )} swapped ${ethValue} ETH for ${tokenValue} ${token_symbol}`;
    } else {
      const tokenValue = ethers.utils.formatUnits(tokenInput, 18);
      const ethValue = ethers.utils.formatEther(ethOutput);
      message = `${user.substring(0, 6)}...${user.substring(
        38
      )} swapped ${tokenValue} ${token_symbol} for ${ethValue} ETH`;
    }
    showNotification(message);
    console.log(
      "Swap event:",
      user,
      ethInput.toString(),
      tokenInput.toString(),
      ethOutput.toString(),
      tokenOutput.toString()
    );
  });
}

// =============================================================================
//                                SANITY CHECK
// =============================================================================
function check(name, swap_rate, condition) {
  if (condition) {
    console.log(name + ": SUCCESS");
    return swap_rate == 0 ? 6 : 10;
  } else {
    console.log(name + ": FAILED");
    return 0;
  }
}

const sanityCheck = async function () {
  var swap_fee = await exchange_contract.connect(provider.getSigner(defaultAccount)).getSwapFee();
  console.log("Beginning Sanity Check.");

  var accounts = await provider.listAccounts();
  defaultAccount = accounts[0];
  var score = 0;
  var start_state = await getPoolState();
  var start_tokens = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);

  // No liquidity provider rewards implemented yet
  if (Number(swap_fee[0]) == 0) {
    await swapETHForTokens(100, 1);
    var state1 = await getPoolState();
    var expected_tokens_received = 100 * start_state.token_eth_rate;
    var user_tokens1 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Testing simple exchange of ETH to token",
      swap_fee[0],
      Math.abs(start_state.token_liquidity - expected_tokens_received - state1.token_liquidity) < 5 &&
      state1.eth_liquidity - start_state.eth_liquidity === 100 &&
      Math.abs(Number(start_tokens) + expected_tokens_received - Number(user_tokens1)) < 5
    );

    await swapTokensForETH(100, 10);
    var state2 = await getPoolState();
    var expected_eth_received = 100 * state1.eth_token_rate;
    var user_tokens2 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test simple exchange of token to ETH",
      swap_fee[0],
      state2.token_liquidity === state1.token_liquidity + 100 &&
      Math.abs(state1.eth_liquidity - expected_eth_received - state2.eth_liquidity) < 5 &&
      Number(user_tokens2) === Number(user_tokens1) - 100
    );

    await addLiquidity(100, 1);
    var expected_tokens_added = 100 * state2.token_eth_rate;
    var state3 = await getPoolState();
    var user_tokens3 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test adding liquidity",
      swap_fee[0],
      state3.eth_liquidity === state2.eth_liquidity + 100 &&
      Math.abs(state3.token_liquidity - (state2.token_liquidity + expected_tokens_added)) < 5 &&
      Math.abs(Number(user_tokens3) - (Number(user_tokens2) - expected_tokens_added)) < 5
    );

    await removeLiquidity(10, 1);
    var expected_tokens_removed = 10 * state3.token_eth_rate;
    var state4 = await getPoolState();
    var user_tokens4 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test removing liquidity",
      swap_fee[0],
      state4.eth_liquidity === state3.eth_liquidity - 10 &&
      Math.abs(state4.token_liquidity - (state3.token_liquidity - expected_tokens_removed)) < 5 &&
      Math.abs(Number(user_tokens4) - (Number(user_tokens3) + expected_tokens_removed)) < 5
    );

    await removeAllLiquidity(1);
    expected_tokens_removed = 90 * state4.token_eth_rate;
    var state5 = await getPoolState();
    var user_tokens5 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test removing all liquidity",
      swap_fee[0],
      state5.eth_liquidity - (state4.eth_liquidity - 90) < 5 &&
      Math.abs(state5.token_liquidity - (state4.token_liquidity - expected_tokens_removed)) < 5 &&
      Math.abs(Number(user_tokens5) - (Number(user_tokens4) + expected_tokens_removed)) < 5
    );
  }

  // LP provider rewards implemented
  else {
    var swap_fee = swap_fee[0] / swap_fee[1];
    console.log("swap fee: ", swap_fee);

    await swapETHForTokens(100, 1);
    var state1 = await getPoolState();
    var expected_tokens_received = 100 * (1 - swap_fee) * start_state.token_eth_rate;
    var user_tokens1 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Testing simple exchange of ETH to token",
      swap_fee[0],
      Math.abs(start_state.token_liquidity - expected_tokens_received - state1.token_liquidity) < 5 &&
      state1.eth_liquidity - start_state.eth_liquidity === 100 &&
      Math.abs(Number(start_tokens) + expected_tokens_received - Number(user_tokens1)) < 5
    );

    await swapTokensForETH(100, 1);
    var state2 = await getPoolState();
    var expected_eth_received = 100 * (1 - swap_fee) * state1.eth_token_rate;
    var user_tokens2 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test simple exchange of token to ETH",
      swap_fee[0],
      state2.token_liquidity === state1.token_liquidity + 100 &&
      Math.abs(state1.eth_liquidity - expected_eth_received - state2.eth_liquidity) < 5 &&
      Number(user_tokens2) === Number(user_tokens1) - 100
    );

    await addLiquidity(100, 1);
    var expected_tokens_added = 100 * state2.token_eth_rate;
    var state3 = await getPoolState();
    var user_tokens3 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test adding liquidity",
      swap_fee[0],
      state3.eth_liquidity === state2.eth_liquidity + 100 &&
      Math.abs(state3.token_liquidity - (state2.token_liquidity + expected_tokens_added)) < 5 &&
      Math.abs(Number(user_tokens3) - (Number(user_tokens2) - expected_tokens_added)) < 5
    );

    // accumulate some lp rewards
    for (var i = 0; i < 20; i++) {
      await swapETHForTokens(100, 1);
      await swapTokensForETH(100, 1);
    }

    var state4 = await getPoolState();
    var user_tokens4 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    await removeLiquidity(10, 1);
    // set to 22 for a bit of leeway, could potentially reduce to 20
    var expected_tokens_removed = (10 + 22 * 100 * swap_fee) * state3.token_eth_rate;
    var state5 = await getPoolState();
    var user_tokens5 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test removing liquidity",
      swap_fee[0],
      state5.eth_liquidity === state4.eth_liquidity - 10 &&
      Math.abs(state5.token_liquidity - (state4.token_liquidity - expected_tokens_removed)) <
      expected_tokens_removed * 1.2 &&
      Math.abs(Number(user_tokens5) - (Number(user_tokens4) + expected_tokens_removed)) <
      expected_tokens_removed * 1.2
    );

    await removeAllLiquidity(1);
    expected_tokens_removed = (90 + 22 * 100 * swap_fee) * state5.token_eth_rate;
    var state6 = await getPoolState();
    var user_tokens6 = await token_contract.connect(provider.getSigner(defaultAccount)).balanceOf(defaultAccount);
    score += check(
      "Test removing all liquidity",
      swap_fee[0],
      Math.abs(state6.eth_liquidity - (state5.eth_liquidity - 90)) < 5 &&
      Math.abs(state6.token_liquidity - (state5.token_liquidity - expected_tokens_removed)) <
      expected_tokens_removed * 1.2 &&
      Number(user_tokens6) > Number(user_tokens5)
    );
  }
  console.log("Final score: " + score + "/50");
};

// Sleep 3s to ensure init() finishes before sanityCheck() runs on first load.
// If you run into sanityCheck() errors due to init() not finishing, please extend the sleep time.

setTimeout(function () {
  sanityCheck();
}, 6000);
