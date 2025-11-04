// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// Interface matching your Stylus wallet `init` function
interface IUserWallet {
    function init(
        address owner,
        address entryPoint,
        address confErc20
    ) external;
}

/// Factory for deploying Stylus wallets deterministically via CREATE2
contract WalletFactory {
    address public immutable implementation;
    address public immutable entryPoint;
    address public immutable confErc20;

    event WalletDeployed(address indexed wallet, address indexed owner, bytes32 salt);

    constructor(address _implementation, address _entryPoint, address _confErc20) {
        implementation = _implementation;
        entryPoint = _entryPoint;
        confErc20 = _confErc20;
    }

    function deployWallet(bytes32 salt, address walletOwner) external returns (address wallet) {
        bytes memory bytecode = abi.encodePacked(type(Proxy).creationCode, abi.encode(implementation));

        assembly {
            wallet := create2(0, add(bytecode, 0x20), mload(bytecode), salt)
            if iszero(extcodesize(wallet)) { revert(0, 0) }
        }

        IUserWallet(wallet).init(walletOwner, entryPoint, confErc20);
        emit WalletDeployed(wallet, walletOwner, salt);
    }

    /// Off-chain can use this to precompute the wallet address
    function predictWalletAddress(bytes32 salt) external view returns (address predicted) {
        bytes memory bytecode = abi.encodePacked(type(Proxy).creationCode, abi.encode(implementation));
        bytes32 hash = keccak256(abi.encodePacked(bytes1(0xff), address(this), salt, keccak256(bytecode)));
        predicted = address(uint160(uint256(hash)));
    }
}

/// Minimal EIP-1167 Proxy
contract Proxy {
    constructor(address _impl) {
        assembly {
            sstore(0x0, _impl)
        }
    }

    fallback() external payable {
        assembly {
            let impl := sload(0x0)
            calldatacopy(0, 0, calldatasize())
            let result := delegatecall(gas(), impl, 0, calldatasize(), 0, 0)
            returndatacopy(0, 0, returndatasize())
            switch result
            case 0 { revert(0, returndatasize()) }
            default { return(0, returndatasize()) }
        }
    }
}
