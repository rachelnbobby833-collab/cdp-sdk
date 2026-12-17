// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

/// Placeholder only — replace with the source of the contract you deployed.
contract Counter {
    uint256 public count;

    constructor(uint256 initialCount) {
        count = initialCount;
    }

    function increment() external {
        count += 1;
    }
}
