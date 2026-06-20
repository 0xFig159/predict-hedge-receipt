import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Trans } from "react-i18next";
import { useSignAndExecuteTransaction, useCurrentAccount } from "@mysten/dapp-kit";
import { Transaction } from "@mysten/sui/transactions";
import type { SuiObjectData } from "@mysten/sui/jsonRpc";
import { getSuiClient, NETWORK } from "../utils/sui";
import { useDemoMode } from "../DemoMode";

interface HedgeReceipt {
  objectId: string;
  owner: string;
  exposure: string;
  exposureCoin: string;
  hedgeMarket: string;
  premium: string;
  protectionLow: string;
  protectionHigh: string;
  pnlStatus: number;
  createdAt: string;
  settledAt: string;
}

const STATUS_MAP: Record<number, string> = {
  0: "status.active",
  1: "status.itm",
  2: "status.otm",
};

const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID || "";

function formatSui(mist: string): string {
  const val = Number(mist) / 1e9;
  return val.toFixed(4);
}

function parseReceipt(obj: SuiObjectData): HedgeReceipt | null {
  const fields = (obj.content as any)?.fields;
  if (!fields) return null;
  return {
    objectId: obj.objectId!,
    owner: fields.owner,
    exposure: fields.exposure,
    exposureCoin: fields.exposure_coin,
    hedgeMarket: fields.hedge_market,
    premium: fields.premium,
    protectionLow: fields.protection_low,
    protectionHigh: fields.protection_high,
    pnlStatus: fields.pnl_status,
    createdAt: fields.created_at,
    settledAt: fields.settled_at,
  };
}

const DEMO_RECEIPT: HedgeReceipt = {
  objectId: "0x2b2c5a8f537dd9ffa9f598546fc8b92603ae9b0fe9293beb16b565f65d00ab4c",
  owner: "0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18",
  exposure: "1000000000000",
  exposureCoin: "SUI",
  hedgeMarket: "predict_sui_usd",
  premium: "50000000000",
  protectionLow: "8000",
  protectionHigh: "12000",
  pnlStatus: 0,
  createdAt: "0",
  settledAt: "0",
};

const DEMO_TX_DIGEST = "HdjkL3wTxfG5qR7p9Zn2mB4cV6eX8aY0sQ1uW3oI5kG7jM9lN2p";

export default function Console() {
  const { t } = useTranslation();
  const { isDemo } = useDemoMode();
  const account = useCurrentAccount();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();
  const [exposureInput, setExposureInput] = useState(isDemo ? "1000" : "");
  const [exposureCoin, setExposureCoin] = useState<"SUI" | "BTC">("SUI");
  const [protectionLow, setProtectionLow] = useState(isDemo ? "80" : "80");
  const [protectionHigh, setProtectionHigh] = useState(isDemo ? "120" : "120");
  const [premium, setPremium] = useState(isDemo ? "50" : "0.5");
  const [minting, setMinting] = useState(false);
  const [txDigest, setTxDigest] = useState<string | null>(isDemo ? DEMO_TX_DIGEST : null);
  const [receipt, setReceipt] = useState<HedgeReceipt | null>(isDemo ? DEMO_RECEIPT : null);
  const [receipts, setReceipts] = useState<HedgeReceipt[]>(isDemo ? [DEMO_RECEIPT] : []);
  const [loadingReceipts, setLoadingReceipts] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const recommendedLow = exposureCoin === "SUI" ? "85" : "75";
  const recommendedHigh = exposureCoin === "SUI" ? "115" : "125";

  const loadReceipts = useCallback(async () => {
    if (!account) return;
    setLoadingReceipts(true);
    setError(null);
    try {
      const client = getSuiClient();
      const ownedObjects = await client.getOwnedObjects({
        owner: account.address,
        options: { showContent: true, showType: true },
      });

      const hedgeObjects = ownedObjects.data.filter(
        (obj) =>
          obj.data?.type?.includes("hedge_receipt::hedge_receipt::HedgeReceipt") &&
          obj.data
      );

      const parsed = hedgeObjects
        .map((obj) => obj.data && parseReceipt(obj.data))
        .filter((r): r is HedgeReceipt => r !== null);

      setReceipts(parsed);
    } catch (e: any) {
      setError(t("console.errorLoad", { msg: e.message }));
    } finally {
      setLoadingReceipts(false);
    }
  }, [account, t]);

  useEffect(() => {
    (async () => {
      try {
        const client = getSuiClient();
        await client.getLatestSuiSystemState();
      } catch {
        // Network check best-effort
      }
    })();
  }, []);

  const handleMint = async () => {
    if (!account || !PACKAGE_ID) {
      setError(t("console.errorConnect"));
      return;
    }

    setMinting(true);
    setError(null);
    setSuccess(null);
    setTxDigest(null);

    try {
      const tx = new Transaction();

      const exposureMist = BigInt(Math.round(Number(exposureInput) * 1e9));
      const premiumMist = BigInt(Math.round(Number(premium) * 1e9));

      tx.moveCall({
        target: `${PACKAGE_ID}::hedge_receipt::create_hedge`,
        arguments: [
          tx.pure.address(account.address),
          tx.pure.u64(exposureMist),
          tx.pure.string(exposureCoin),
          tx.pure.string(`predict_${exposureCoin.toLowerCase()}_usd`),
          tx.pure.u64(premiumMist),
          tx.pure.u64(Math.round(Number(protectionLow) * 100)),  // USD cents
          tx.pure.u64(Math.round(Number(protectionHigh) * 100)), // USD cents
        ],
      });

      signAndExecute(
        { transaction: tx, chain: `sui:${NETWORK}` },
        {
          onSuccess: async (result) => {
            const digest = result.digest;
            setTxDigest(digest);
            setSuccess(t("console.successMint", { digest: digest.slice(0, 10) }));

            // Wait for the transaction to be indexed
            await new Promise((r) => setTimeout(r, 3000));

            // Fetch the created receipt
            try {
              const client = getSuiClient();
              const txn = await client.getTransactionBlock({
                digest,
                options: {
                  showObjectChanges: true,
                  showInput: false,
                  showEffects: true,
                },
              });

              const created = txn.objectChanges?.find(
                (c) => c.type === "created"
              );

              if (created && created.type === "created") {
                const objData = await client.getObject({
                  id: created.objectId,
                  options: { showContent: true },
                });

                const parsed = objData.data && parseReceipt(objData.data);
                if (parsed) {
                  setReceipt(parsed);
                  setReceipts((prev) => [parsed, ...prev]);
                }
              }
            } catch {
              // receipt fetch best-effort
            }

            setMinting(false);
          },
          onError: (err) => {
            setError(t("console.errorTx", { msg: err.message }));
            setMinting(false);
          },
        }
      );
    } catch (e: any) {
      setError(t("console.errorMint", { msg: e.message }));
      setMinting(false);
    }
  };

  return (
    <div className="page console">
      <h1 className="page-title">{t("console.title")}</h1>
      <p className="page-desc">{t("console.desc")}</p>

      {isDemo && (
        <div className="alert alert-info">
          <strong>🧪 Demo Mode</strong> &mdash; Showing example data. No wallet required.
        </div>
      )}

      {!account && !isDemo && (
        <div className="alert alert-info">
          {t("console.connectWallet")}
        </div>
      )}

      {!isDemo && !PACKAGE_ID && account && (
        <div className="alert alert-warn">
          <Trans i18nKey="console.setPackageId">
            Set <code>VITE_PACKAGE_ID</code> in <code>app/.env</code> after deploying.
            See README for instructions.
          </Trans>
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="console-grid">
        <div className="panel panel-input">
          <h2>{t("console.treasuryExposure")}</h2>
          <div className="form-group">
            <label>{t("console.asset")}</label>
            <div className="coin-toggle">
              <button
                className={`toggle-btn ${exposureCoin === "SUI" ? "active" : ""}`}
                onClick={() => setExposureCoin("SUI")}
              >
                SUI
              </button>
              <button
                className={`toggle-btn ${exposureCoin === "BTC" ? "active" : ""}`}
                onClick={() => setExposureCoin("BTC")}
              >
                BTC
              </button>
            </div>
          </div>
          <div className="form-group">
            <label>{t("console.exposureAmount", { coin: exposureCoin })}</label>
            <input
              type="number"
              className="input"
              value={exposureInput}
              onChange={(e) => setExposureInput(e.target.value)}
              placeholder={t("console.placeholderExposure")}
              min="0"
              step="0.01"
            />
          </div>

          <h2>{t("console.protectionRange")}</h2>
          <div className="protection-row">
            <div className="form-group">
              <label>{t("console.low")}</label>
              <input
                type="number"
                className="input"
                value={protectionLow}
                onChange={(e) => setProtectionLow(e.target.value)}
                min="0"
                step="1"
              />
            </div>
            <div className="form-group">
              <label>{t("console.high")}</label>
              <input
                type="number"
                className="input"
                value={protectionHigh}
                onChange={(e) => setProtectionHigh(e.target.value)}
                min="0"
                step="1"
              />
            </div>
          </div>
          <p className="hint">
            {t("console.recommended", { low: recommendedLow, high: recommendedHigh })}
          </p>

          <h2>{t("console.premium")}</h2>
          <div className="form-group">
            <label>{t("console.maxPremium", { coin: exposureCoin })}</label>
            <input
              type="number"
              className="input"
              value={premium}
              onChange={(e) => setPremium(e.target.value)}
              min="0"
              step="0.1"
            />
          </div>

          <button
            className="btn btn-primary btn-block"
            onClick={handleMint}
            disabled={minting || (!isDemo && (!account || !PACKAGE_ID))}
          >
            {minting ? t("console.minting") : isDemo ? "Demo — Wallet Required to Mint" : t("console.mint")}
          </button>
        </div>

        <div className="panel panel-receipt">
          <h2>{t("console.hedgeReceipt")}</h2>

          {txDigest && (
            <div className="tx-link">
              <a
                href={`https://testnet.suivision.xyz/txblock/${txDigest}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("console.viewTransaction")}
              </a>
            </div>
          )}

          {receipt ? (
            <div className="receipt-card">
              <div className="receipt-header">
                <span className={`status-badge status-${receipt.pnlStatus}`}>
                  {t(STATUS_MAP[receipt.pnlStatus] || "status.unknown")}
                </span>
              </div>
              <div className="receipt-body">
                <div className="receipt-row">
                  <span className="label">{t("receipt.asset")}</span>
                  <span className="value">{receipt.exposureCoin}</span>
                </div>
                <div className="receipt-row">
                  <span className="label">{t("receipt.exposure")}</span>
                  <span className="value">{formatSui(receipt.exposure)}</span>
                </div>
                <div className="receipt-row">
                  <span className="label">{t("receipt.premium")}</span>
                  <span className="value cost">{formatSui(receipt.premium)}</span>
                </div>
                <div className="receipt-row">
                  <span className="label">{t("receipt.protection")}</span>
                  <span className="value gold">
                    ${Number(receipt.protectionLow) / 100} &ndash; $
                    {Number(receipt.protectionHigh) / 100}
                  </span>
                </div>
                <div className="receipt-row">
                  <span className="label">{t("receipt.market")}</span>
                  <span className="value">{receipt.hedgeMarket}</span>
                </div>
                <div className="receipt-row">
                  <span className="label">{t("receipt.receiptId")}</span>
                  <span className="value mono">
                    {receipt.objectId.slice(0, 10)}...
                  </span>
                </div>
              </div>
              <div className="receipt-footer">
                <a
                  href={`https://testnet.suivision.xyz/object/${receipt.objectId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                >
                  {t("console.viewSuiVision")}
                </a>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>{t("console.noActiveReceipt")}</p>
            </div>
          )}

          <h2 className="section-title">{t("console.yourReceipts")}</h2>
          <button className="btn btn-sm" onClick={loadReceipts} disabled={loadingReceipts}>
            {loadingReceipts ? t("console.loading") : t("console.refresh")}
          </button>

          {receipts.length === 0 && !loadingReceipts && (
            <p className="hint" style={{ marginTop: "1rem" }}>
              {t("console.noReceiptsFound")}
            </p>
          )}

          <div className="receipt-list">
            {receipts.map((r) => (
              <div key={r.objectId} className="receipt-row-item">
                <div className="receipt-row">
                  <span className="label">{r.exposureCoin}</span>
                  <span className="value">{formatSui(r.exposure)}</span>
                  <span className={`status-badge status-${r.pnlStatus}`}>
                    {t(STATUS_MAP[r.pnlStatus])}
                  </span>
                </div>
                <div className="receipt-row">
                  <span className="label">{t("receipt.premium")}</span>
                  <span className="value cost">{formatSui(r.premium)} {r.exposureCoin}</span>
                </div>
                <a
                  href={`https://testnet.suivision.xyz/object/${r.objectId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="receipt-link"
                >
                  {r.objectId.slice(0, 16)}...
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
