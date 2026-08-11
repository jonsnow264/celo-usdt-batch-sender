// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function transferFrom(
        address from,
        address to,
        uint256 value
    ) external returns (bool);
}

contract CeloUSDTBatchSender {
    error LengthMismatch();
    error EmptyBatch();
    error ZeroRecipient(uint256 index);
    error ZeroAmount(uint256 index);
    error TransferFailed(uint256 index);

    event BatchSent(
        address indexed sender,
        address indexed token,
        uint256 recipientCount,
        uint256 totalAmount
    );

    function batchTransfer(
        address token,
        address[] calldata recipients,
        uint256[] calldata amounts
    ) external returns (uint256 totalAmount) {
        if (recipients.length == 0) revert EmptyBatch();
        if (recipients.length != amounts.length) revert LengthMismatch();
        require(token != address(0), "TOKEN_ZERO");

        uint256 length = recipients.length;

        for (uint256 i = 0; i < length; ) {
            address recipient = recipients[i];
            uint256 amount = amounts[i];

            if (recipient == address(0)) revert ZeroRecipient(i);
            if (amount == 0) revert ZeroAmount(i);

            bool ok = IERC20(token).transferFrom(
                msg.sender,
                recipient,
                amount
            );

            if (!ok) revert TransferFailed(i);

            totalAmount += amount;

            unchecked {
                ++i;
            }
        }

        emit BatchSent(msg.sender, token, length, totalAmount);
    }
}
