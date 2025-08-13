// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SimpleStorage_Auto {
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
}
