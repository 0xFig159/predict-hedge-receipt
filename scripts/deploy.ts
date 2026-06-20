import { execSync } from "child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";

const CONTRACTS_DIR = join(__dirname, "..", "contracts");
const APP_DIR = join(__dirname, "..", "app");
const DEPLOYMENTS_DIR = join(APP_DIR, "deployments");

interface Deployment {
  packageId: string;
  updatedAt: string;
  network: string;
}

async function main() {
  console.log("=== Deploy HedgeReceipt to Sui Testnet ===\n");

  // Ensure deployments directory exists
  if (!existsSync(DEPLOYMENTS_DIR)) {
    mkdirSync(DEPLOYMENTS_DIR, { recursive: true });
  }

  // Build the package
  console.log("1. Building Move package...");
  execSync("sui move build", { cwd: CONTRACTS_DIR, stdio: "inherit" });

  // Publish to testnet
  console.log("\n2. Publishing to Sui Testnet...");
  const publishOutput = execSync(
    "sui client publish --gas-budget 50000000 --skip-fetch-latest-git-deps --json",
    { cwd: CONTRACTS_DIR, stdio: ["ignore", "pipe", "pipe"] }
  ).toString();

  const publishResult = JSON.parse(publishOutput);
  const effects = publishResult.effects;

  if (!effects) {
    console.error("Publish failed. Full output:", publishOutput);
    process.exit(1);
  }

  // Extract package ID from created objects
  const packageId = publishResult?.objectChanges?.find(
    (c: any) => c.type === "published"
  )?.packageId;

  if (!packageId) {
    console.error("Could not find package ID in publish result");
    process.exit(1);
  }

  console.log(`\n✅ Package ID: ${packageId}`);

  // Save deployment info
  const deployment: Deployment = {
    packageId,
    updatedAt: new Date().toISOString(),
    network: "testnet",
  };

  const deploymentPath = join(DEPLOYMENTS_DIR, "testnet.json");
  writeFileSync(deploymentPath, JSON.stringify(deployment, null, 2));
  console.log(`\n📄 Deployment info saved to: ${deploymentPath}`);

  // Find digest from the transaction
  const digest = publishResult?.digest || "unknown";
  console.log(`🔗 Transaction Digest: ${digest}`);
  console.log(`🔍 Explorer: https://testnet.suivision.xyz/package/${packageId}`);

  console.log("\n=== Deploy complete ===");
}

main().catch(console.error);
