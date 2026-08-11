CELO USDT BATCH SENDER - EASY VERSION
======================================

This version avoids Remix completely.

WHAT YOU GET
------------
1. A local GUI.
2. A "Deploy My Batch Contract" button.
3. MetaMask signs the deployment; this app never asks for a seed phrase/private key.
4. After deployment, the contract address is saved in your browser.
5. Paste recipient addresses and amounts.
6. Approve the exact USDT total.
7. Send all recipients in one Celo transaction.

IMPORTANT NETWORK
-----------------
Celo Mainnet
Chain ID: 42220
Currency: CELO
RPC: https://forno.celo.org
Explorer: https://celoscan.io

Celo USDT
---------
0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e
USDT decimals: 6

HOW TO START
------------
1. Install Node.js LTS if it is not already installed:
   https://nodejs.org/

2. Extract this ZIP.

3. Double-click:
   start.bat

4. The first run installs the required Node packages.
   This is only needed once.

5. Your browser opens:
   http://localhost:3000

6. Connect MetaMask.

7. Switch MetaMask to Celo Mainnet.

8. Click "Deploy My Batch Contract".
   MetaMask will show the deployment transaction.
   Check it and confirm.

9. After deployment, the GUI displays your contract address.

10. Enter recipients like:
    0x1111111111111111111111111111111111111111,5
    0x2222222222222222222222222222222222222222,10.5

11. Click Validate / Check.

12. Click Approve Exact Total.
    MetaMask will show the USDT approval.

13. After approval, click Send Batch.
    MetaMask will show the one batch transaction.

NO PRIVATE KEY
--------------
Never type a seed phrase or private key into this application.
The only signing is performed by MetaMask.

COST
----
There is no multisender platform/service fee in this project.
You pay the Celo network transaction cost and any wallet/provider fee.

The deployment is a separate transaction and costs Celo gas.
After deployment, each batch is one transaction.

TEST FIRST
----------
Before sending a large batch, test with 1-2 addresses and a tiny amount.

CONTRACT DESIGN
---------------
The batch contract has:
- no owner
- no admin
- no upgradeability
- no service fee
- no withdrawal function
- no token custody between calls

It only uses ERC-20 transferFrom() to send the approved tokens.

LIMIT
-----
The GUI limits a batch to 100 recipients to keep gas usage reasonable.
You can split a larger list into multiple batches.

SECURITY
--------
Verify the deployed contract address shown by the GUI before approving USDT.
Only use the official Celo USDT address listed above.


RENDER
------
See DEPLOY_TO_RENDER.txt for the ready-to-deploy Render steps.
