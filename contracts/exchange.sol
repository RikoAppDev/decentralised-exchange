// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.0;


import './token.sol';
import "hardhat/console.sol";


contract TokenExchange is Ownable {
    string public exchange_name = 'KEXchange';

    address tokenAddr = 0x5FbDB2315678afecb367f032d93F642f64180aa3;
    Token public token = Token(tokenAddr);

    // Liquidity pool for the exchange
    uint private token_reserves = 0;
    uint private eth_reserves = 0;

    mapping(address => uint) private lps;

    // Needed for looping through the keys of the lps mapping
    address[] private lp_providers;

    // liquidity rewards
    uint private swap_fee_numerator = 3;
    uint private swap_fee_denominator = 100;

    // Constant: x * y = k
    uint private k;

    constructor() {}
    uint public totalLiquidityShares = 0;

    // Event emitted when liquidity is added
    event LiquidityAdded(address indexed provider, uint amountETH, uint amountTokens);
    // Event emitted when liquidity is removed
    event LiquidityRemoved(address indexed provider, uint amountETH, uint amountTokens);
    // Event emitted when a swap is made
    event Swap(address indexed user, uint ethInput, uint tokenInput, uint ethOutput, uint tokenOutput);

    // Function createPool: Initializes a liquidity pool between your Token and ETH.
    // ETH will be sent to pool in this transaction as msg.value
    // amountTokens specifies the amount of tokens to transfer from the liquidity provider.
    // Sets up the initial exchange rate for the pool by setting amount of token and amount of ETH.
    function createPool(uint amountTokens) external payable onlyOwner {
        // This function is already implemented for you; no changes needed.

        // require pool does not yet exist:
        require(token_reserves == 0, "Token reserves was not 0");
        require(eth_reserves == 0, "ETH reserves was not 0.");

        // require nonzero values were sent
        require(msg.value > 0, "Need eth to create pool.");
        uint tokenSupply = token.balanceOf(msg.sender);
        require(amountTokens <= tokenSupply, "Not have enough tokens to create the pool");
        require(amountTokens > 0, "Need tokens to create pool.");

        token.transferFrom(msg.sender, address(this), amountTokens);
        token_reserves = token.balanceOf(address(this));
        eth_reserves = msg.value;
        k = token_reserves * eth_reserves;
    }

    // Function removeLP: removes a liquidity provider from the list.
    // This function also removes the gap left over from simply running "delete".
    function removeLP(uint index) private {
        require(index < lp_providers.length, "specified index is larger than the number of lps");
        lp_providers[index] = lp_providers[lp_providers.length - 1];
        lp_providers.pop();
    }

    // Function getSwapFee: Returns the current swap fee ratio to the client.
    function getSwapFee() public view returns (uint, uint) {
        return (swap_fee_numerator, swap_fee_denominator);
    }

    // ============================================================
    //                    FUNCTIONS TO IMPLEMENT
    // ============================================================

    /* ========================= Liquidity Provider Functions =========================  */

    // Function addLiquidity: Adds liquidity given a supply of ETH (sent to the contract as msg.value).
    // You can change the inputs, or the scope of your function, as needed.
    function addLiquidity(uint max_exchange_rate, uint min_exchange_rate) external payable {
        // Need to add some ETH
        require(msg.value > 0, "Need to add some ETH");
        // adress need to be valid
        require(msg.sender != address(0), "Invalid address");
        // liquidity poll can not be empty
        require(token_reserves > 0 && eth_reserves > 0, "Liquidity pool is empty");

        // If new ETH is added to pool, we need to add equivalent token amout too to keep same exchange ratio
        uint equivalentTokenAmount = (token_reserves * msg.value) / eth_reserves;
        require(equivalentTokenAmount > 0, "Not even a single token would be added");
        // Sender needs to have suficient amount of tokens
        uint senderBalance = token.balanceOf(msg.sender);
        require(senderBalance >= equivalentTokenAmount, "Not enough tokens in senders balance");

        // Transfer tokens from sender address to contract address
        token.transferFrom(msg.sender, address(this), equivalentTokenAmount);
        // calculate how many shares provider will get
        uint liquidityShare;
        if (totalLiquidityShares == 0) {
            // if first provider
            liquidityShare = msg.value;
            totalLiquidityShares = liquidityShare;
        } else {
            liquidityShare = (msg.value * totalLiquidityShares) / eth_reserves;
            totalLiquidityShares += liquidityShare;
        }
        // new provider, we need to add his address to lp_providers
        if (lps[msg.sender] == 0) {
            lp_providers.push(msg.sender);
        }

        // add new shares to his existing ones
        lps[msg.sender] += liquidityShare;

        // Update reserves and k
        token_reserves += equivalentTokenAmount;
        eth_reserves += msg.value;
        k = token_reserves * eth_reserves;
    }

    // Function removeLiquidity: Removes liquidity given the desired amount of ETH to remove.
    // You can change the inputs, or the scope of your function, as needed.
    function removeLiquidity(uint amountETH, uint max_exchange_rate, uint min_exchange_rate) public payable {
        // ETH amount must be positive
        require(amountETH > 0, "Amount of ETH must be positive");
        // pool needs to have a liquidity
        require(totalLiquidityShares > 0, "Liquidity pool is empty");
        // sender need to be valid
        require(msg.sender != address(0), "Invalid address");
        // sender needs to be liquidity provider
        uint senderShares = lps[msg.sender];
        require(senderShares > 0, "Sender is not a liquidity provider");

        // check if trying to remove all ETHs than eth_reserves liquidity poll has
        require(eth_reserves - amountETH >= 1, "Must leave at least 1 ETH in pool");
        // check if trying to remove all tokens than token_reserves liquidity poll has
        uint equivalentTokenAmount = (amountETH * token_reserves) / eth_reserves;
        require(token_reserves - equivalentTokenAmount >= 1, "Must leave at least 1 token in pool");

        // calculate how many shares provider will remove
        uint liquidityShareToRemove = (amountETH * totalLiquidityShares) / eth_reserves;
        // check if sender has enough shares
        require(senderShares >= liquidityShareToRemove, "Sender has not enough shares in liquidity pool");

        // remove shares from sender
        lps[msg.sender] -= liquidityShareToRemove;
        // remove user shares from total shares
        totalLiquidityShares -= liquidityShareToRemove;
        // remove sender from lp_providers if he has no shares left
        if (lps[msg.sender] == 0) {
            for (uint i = 0; i < lp_providers.length; i++) {
                if (lp_providers[i] == msg.sender) {
                    removeLP(i);
                    break;
                }
            }
        }

        // Update reserves and k
        token_reserves -= equivalentTokenAmount;
        eth_reserves -= amountETH;
        k = token_reserves * eth_reserves;

        // Transfer tokens from contract address to sender address
        bool success = token.transfer(msg.sender, equivalentTokenAmount);
        require(success, "Failed to send tokens");

        // Transfer ETH from contract address to sender address
        (success,) = payable(msg.sender).call{value: amountETH}("");
        require(success, "Failed to send Ether");

        // Emit event
        emit LiquidityRemoved(msg.sender, amountETH, equivalentTokenAmount);
    }

    // Function removeAllLiquidity: Removes all liquidity that msg.sender is entitled to withdraw
    // You can change the inputs, or the scope of your function, as needed.
    function removeAllLiquidity(uint max_exchange_rate, uint min_exchange_rate) external payable {
        // check if pool has liquidity
        require(totalLiquidityShares > 0, "Liquidity pool is empty");
        // sender needs to be liquidity provider
        uint senderShares = lps[msg.sender];
        require(senderShares > 0, "Sender is not a liquidity provider");

        // amount of ETH user can withdraw
        uint amountETH = (senderShares * eth_reserves) / totalLiquidityShares;

        removeLiquidity(amountETH, max_exchange_rate, min_exchange_rate);
    }
    /***  Define additional functions for liquidity fees here as needed ***/

    /* ========================= Swap Functions =========================  */

    // Function swapTokensForETH: Swaps your token with ETH
    // You can change the inputs, or the scope of your function, as needed.
    function swapTokensForETH(uint amountTokens, uint max_exchange_rate) external payable {
    //     require(false, string(abi.encodePacked(
    //     "=== SWAP TOKENS FOR ETH DEBUG ===\n",
    //     "Initial State:\n",
    //     "- ETH reserves: ", toString(eth_reserves), "\n",
    //     "- Token reserves: ", toString(token_reserves), "\n",
    //     "- k: ", toString(k), "\n",
    //     "Swap Input:\n",
    //     "- Tokens to swap: ", toString(amountTokens), "\n",
    //     "- Sender balance: ", toString(token.balanceOf(msg.sender)), "\n",
    //     "- Contract token balance: ", toString(token.balanceOf(address(this))), "\n",
    //     "Calculated Values:\n",
    //     "- New token reserves: ", toString(amountTokens + token_reserves), "\n",
    //     "- New ETH reserves: ", toString(k / (amountTokens + token_reserves)), "\n",
    //     "- ETH to send back: ", toString(eth_reserves - (k / (amountTokens + token_reserves))), "\n"
    // )));
        // Need to add some tokens
        require(amountTokens > 0, "Need to add some tokens");
        // sender need to be valid
        require(msg.sender != address(0), "Invalid address");
        // liquidity poll can not be empty
        require(token_reserves > 0 && eth_reserves > 0, "Liquidity pool is empty");
        // Sender needs to have suficient amount of tokens
        uint senderBalance = token.balanceOf(msg.sender);
        require(senderBalance >= amountTokens, "Not enough tokens in senders balance");

        // Calculate new token reserves
        uint new_token_reserves_state = amountTokens + token_reserves;
        // Calute new eth reserve using formula: k = token_reserves * eth_reserves
        uint new_eth_reserves_state = (k / new_token_reserves_state);

        // new token reserve state need to have more then 1 token, same for eth
        require(new_token_reserves_state >= 1, "Must remain at least 1 token");
        require(new_eth_reserves_state >= 1, "Must remain at least 1 eth");

        // Calculate equivalent eth to send back
        uint eth_to_send_back = eth_reserves - new_eth_reserves_state;
        // transfer token amount from sender addres to contact adress
        token.transferFrom(msg.sender, address(this), amountTokens);
        // send eth back to sender adress
        payable(msg.sender).transfer(eth_to_send_back);
        // Update reserves and k
        token_reserves = new_token_reserves_state;
        eth_reserves = new_eth_reserves_state;
        k = token_reserves * eth_reserves;

        // Emit event
        emit Swap(msg.sender, 0, amountTokens, eth_to_send_back, 0);
    }

    // Function swapETHForTokens: Swaps ETH for your tokens
    // ETH is sent to contract as msg.value
    // You can change the inputs, or the scope of your function, as needed.
    function swapETHForTokens(uint max_exchange_rate) external payable {
       // Need to add some ETH
        require(msg.value > 0, "Need to add some ETH");
        // adress need to be valid
        require(msg.sender != address(0), "Invalid address");
        // liquidity poll can not be empty
        require(token_reserves > 0 && eth_reserves > 0, "Liquidity pool is empty");

        uint eth_amount_in = msg.value;

        // Calute new eth reserve
        uint new_eth_reserves_state = eth_reserves + eth_amount_in;
        // Calculate new token reserve using formula: k = token_reserves * eth_reserves
        uint new_token_reserves_state = (k / new_eth_reserves_state);

        // new token reserve state need to have more then 1 token, same for eth
        require(new_token_reserves_state >= 1, "Must remain at least 1 token");
        require(new_eth_reserves_state >= 1, "Must remain at least 1 eth");

        // Calculate equivalent tokens to send back
        uint tokens_to_send_back = token_reserves - new_token_reserves_state;

        // require(false, string(abi.encodePacked(
        //     "=== SWAP DEBUG ===\n",
        //     "Initial State:\n",
        //     "- ETH reserves: ", toString(eth_reserves), "\n",
        //     "- Token reserves: ", toString(token_reserves), "\n",
        //     "- k: ", toString(k), "\n",
        //     "Swap Input:\n",
        //     "- ETH sent in: ", toString(eth_amount_in), "\n",
        //     "Calculated Values:\n",
        //     "- New ETH reserves: ", toString(new_eth_reserves_state), "\n",
        //     "- New token reserves: ", toString(new_token_reserves_state), "\n",
        //     "- Tokens to send: ", toString(tokens_to_send_back), "\n",
        //     "Contract State:\n",
        //     "- Contract token balance: ", toString(token.balanceOf(address(this)))
        // )));

        // transfer token amount from sender addres to contact adress
        token.transfer(msg.sender, tokens_to_send_back);

        // Update reserves and k
        token_reserves = new_token_reserves_state;
        eth_reserves = new_eth_reserves_state;
        k = token_reserves * eth_reserves;

        // Emit event
        emit Swap(msg.sender, msg.value, 0, 0, tokens_to_send_back);
    }
    
    function toString(uint256 value) internal pure returns (string memory) {
    if (value == 0) {
        return "0";
    }
    uint256 temp = value;
    uint256 digits;
    while (temp != 0) {
        digits++;
        temp /= 10;
    }
    bytes memory buffer = new bytes(digits);
    while (value != 0) {
        digits -= 1;
        buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
        value /= 10;
    }
    return string(buffer);
}
}
