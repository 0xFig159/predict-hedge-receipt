import { execSync } from "child_process";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

interface Deployment {
  packageId: string;
}

async function main() {
  console.log("=== Seed HedgeReceipt Demo Data ===\n");

  // Read deployment info
  const deploymentPath = join(__dirname, "..", "app", "deployments", "testnet.json");
  if (!existsSync(deploymentPath)) {
    console.error("No deployment found. Run `bun run testnet:deploy` first.");
    process.exit(1);
  }

  const deployment: Deployment = JSON.parse(readFileSync(deploymentPath, "utf-8"));
  const { packageId } = deployment;
  console.log(`📦 Package ID: ${packageId}`);

  // Get the active address
  const activeAddress = execSync(
    "sui client active-address",
    { encoding: "utf-8" }
  ).trim();
  console.log(`👤 Active address: ${activeAddress}`);

  // Create a hedge receipt via a PTB
  // We'll use a simple approach: call create_hedge through sui client
  console.log("\n1. Creating demo hedge receipt...");

  // Sui CLI doesn't support calling custom module functions directly like `sui client call`
  // We need to construct a PTB or use the transaction builder
  // For simplicity, we'll use the PTB format

  const callArgs = [
    "--package", packageId,
    "--module", "hedge_receipt",
    "--function", "create_hedge",
    "--args",
    `address:${activeAddress}`,        // owner
    `u64:100000000000`,                // exposure (100 SUI in MIST)
    `string:SUI`,                       // exposure_coin
    `string:predict_sui_usd`,          // hedge_market
    `u64:1000000000`,                  // premium (1 SUI)
    `u64:80000`,                       // protection_low ($800)
    `u64:120000`,                      // protection_high ($1200)
    "--gas-budget", "20000000",
    "--json",
  ];

  try {
    const result = execSync(
      `sui client call ${callArgs.join(" ")}`,
      { encoding: "utf-8", stdio: ["ignore", "pipe", "pipe"] }
    );

    const parsed = JSON.parse(result);

    // Extract the created receipt object
    const createdObject = parsed?.objectChanges?.find(
      (c: any) => c.type === "created"
    );

    if (createdObject) {
      console.log(`✅ Hedge receipt created!`);
      console.log(`   Object ID: ${createdObject.objectId}`);
      console.log(`   Type: ${createdObject.objectType}`);
      console.log(`   Digest: ${parsed.digest}`);
      console.log(`   Explorer: https://testnet.suivision.xyz/object/${createdObject.objectId}`);
    } else {
      console.log("⚠️  Object created but could not find it in response");
      console.log("   Raw response:", JSON.stringify(parsed, null, 2).slice(0, 2000));
    }

    console.log("\n=== Seed complete ===");

  } catch (err: any) {
    // If stderr has useful info, print it
    if (err.stderr) {
      // The error might be from the blockchain (e.g., insufficient gas)
      // but for the MVP demo this is expected
      console.error("Seed transaction attempted (may fail if no gas):");
      console.error(err.stderr.toString().slice(0, 1000));
    }
    console.log("\n⚠️  Seed completed with potential error. Check testnet balance.");
    console.log("   Run: `sui client gas` to check balance");
  }
}

main().catch(console.error);
