const express = require("express");
const fs = require("fs");
const path = require("path");
const solc = require("solc");

const app = express();
const PORT = process.env.PORT || 3000;

const source = fs.readFileSync(
  path.join(__dirname, "contracts", "CeloUSDTBatchSender.sol"),
  "utf8"
);

function compile() {
  const input = {
    language: "Solidity",
    sources: {
      "CeloUSDTBatchSender.sol": { content: source }
    },
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      },
      outputSelection: {
        "*": {
          "*": ["abi", "evm.bytecode.object"]
        }
      }
    }
  };

  const output = JSON.parse(solc.compile(JSON.stringify(input)));

  const errors = (output.errors || []).filter(e => e.severity === "error");
  if (errors.length) {
    throw new Error(errors.map(e => e.formattedMessage).join("\n"));
  }

  const c = output.contracts["CeloUSDTBatchSender.sol"]["CeloUSDTBatchSender"];

  return {
    abi: c.abi,
    bytecode: "0x" + c.evm.bytecode.object
  };
}

let artifact;
try {
  artifact = compile();
  console.log("Contract compiled successfully.");
} catch (err) {
  console.error("Compilation failed:", err);
  process.exit(1);
}

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/contract", (_req, res) => {
  res.json({
    ok: true,
    abi: artifact.abi,
    bytecode: artifact.bytecode
  });
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Celo USDT Batch Sender is running at http://localhost:${PORT}`);
});
