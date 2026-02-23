// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract KairosRegistry {
    mapping(bytes32 => address) private owners;
    mapping(bytes32 => string) private names;

    event AppRegistered(bytes32 indexed appId, address indexed owner, string name);
    event BatchAnchored(bytes32 indexed appId, bytes32 batchHash, uint256 eventCount);

    function registerApp(bytes32 appId, string calldata name) external {
        require(owners[appId] == address(0), "App already registered");
        owners[appId] = msg.sender;
        names[appId] = name;
        emit AppRegistered(appId, msg.sender, name);
    }

    function anchorBatch(bytes32 appId, bytes32 batchHash, uint256 eventCount) external {
        require(owners[appId] == msg.sender, "Not owner");
        emit BatchAnchored(appId, batchHash, eventCount);
    }

    function getOwner(bytes32 appId) external view returns (address) {
        return owners[appId];
    }

    function getName(bytes32 appId) external view returns (string memory) {
        return names[appId];
    }
}
