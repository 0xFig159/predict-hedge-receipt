import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Trans } from "react-i18next";
import { getSuiClient } from "../utils/sui";
import { useDemoMode } from "../DemoMode";

const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID || "";
const DEMO_PACKAGE_ID = "0x2b2c5a8f537dd9ffa9f598546fc8b92603ae9b0fe9293beb16b565f65d00ab4c";

const DEMO_HEDGE_TX = {
  digest: "HdjkL3wTxfG5qR7p9Zn2mB4cV6eX8aY0sQ1uW3oI5kG7jM9lN2p",
  status: "success",
  type: "HedgeCreated",
  exposure: "1000 SUI",
  premium: "50 SUI",
  protection: "$80 – $120",
};

export default function Evidence() {
  const { t } = useTranslation();
  const { isDemo } = useDemoMode();
  const [digestInput, setDigestInput] = useState("");
  const [txData, setTxData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLookup = async () => {
    if (!digestInput.trim()) return;
    setLoading(true);
    setError(null);
    setTxData(null);

    try {
      const client = getSuiClient();
      const txn = await client.getTransactionBlock({
        digest: digestInput.trim(),
        options: {
          showObjectChanges: true,
          showEffects: true,
          showEvents: true,
        },
      });
      setTxData(txn);
    } catch (e: any) {
      setError(t("evidence.notFound", { msg: e.message }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page evidence">
      <h1 className="page-title">{t("evidence.title")}</h1>
      <p className="page-desc">{t("evidence.desc")}</p>

      <div className="panel">
        <h2>{t("evidence.deployment")}</h2>
        {isDemo && <div className="demo-badge" style={{ marginBottom: 12 }}>🧪 Demo Mode</div>}
        {PACKAGE_ID || isDemo ? (
          <div className="evidence-item">
            <span className="label">{t("evidence.packageId")}</span>
            <code className="mono">{isDemo ? DEMO_PACKAGE_ID : PACKAGE_ID}</code>
            <a
              href={`https://testnet.suivision.xyz/package/${isDemo ? DEMO_PACKAGE_ID : PACKAGE_ID}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm"
            >
              {t("evidence.openSuiVision")}
            </a>
          </div>
        ) : (
          <p className="hint">
            <Trans i18nKey="evidence.setPackageId">
              Set <code>VITE_PACKAGE_ID</code> in <code>.env</code> after deployment.
            </Trans>
          </p>
        )}
      </div>

      <div className="panel">
        <h2>{t("evidence.contractSource")}</h2>
        <div className="evidence-item">
          <span className="label">{t("evidence.module")}</span>
          <code className="mono">hedge_receipt::hedge_receipt</code>
        </div>
        <div className="evidence-item">
          <span className="label">{t("evidence.struct")}</span>
          <code className="mono">
            HedgeReceipt &#123; owner, exposure, premium, protection_range, pnl_status &#125;
          </code>
        </div>
        <div className="evidence-item">
          <span className="label">{t("evidence.functions")}</span>
          <code className="mono">create_hedge(), settle_hedge()</code>
        </div>
        <div className="evidence-item">
          <span className="label">{t("evidence.events")}</span>
          <code className="mono">HedgeCreated, HedgeSettled</code>
        </div>
      </div>

      {isDemo && (
        <div className="panel">
          <h2>Demo Hedge Transaction</h2>
          <div className="evidence-item">
            <span className="label">Digest</span>
            <code className="mono">{DEMO_HEDGE_TX.digest.slice(0, 16)}...</code>
          </div>
          <div className="evidence-item">
            <span className="label">Type</span>
            <span className="status-ok">{DEMO_HEDGE_TX.type}</span>
          </div>
          <div className="evidence-item">
            <span className="label">Exposure</span>
            <span className="value">{DEMO_HEDGE_TX.exposure}</span>
          </div>
          <div className="evidence-item">
            <span className="label">Premium</span>
            <span className="value">{DEMO_HEDGE_TX.premium}</span>
          </div>
          <div className="evidence-item">
            <span className="label">Protection</span>
            <span className="value gold">{DEMO_HEDGE_TX.protection}</span>
          </div>
          <div className="evidence-item">
            <a
              href={`https://testnet.suivision.xyz/txblock/${DEMO_HEDGE_TX.digest}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm"
            >
              View in SuiVision ↗
            </a>
          </div>
        </div>
      )}

      <div className="panel">
        <h2>{t("evidence.txLookup")}</h2>
        <p className="hint">{t("evidence.txLookupDesc")}</p>
        <div className="lookup-row">
          <input
            type="text"
            className="input"
            value={digestInput}
            onChange={(e) => setDigestInput(e.target.value)}
            placeholder={t("evidence.placeholderDigest")}
          />
          <button className="btn btn-primary" onClick={handleLookup} disabled={loading}>
            {loading ? t("evidence.searching") : t("evidence.lookup")}
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {txData && (
          <div className="tx-result">
            <div className="evidence-item">
              <span className="label">{t("evidence.digest")}</span>
              <code className="mono">{txData.digest}</code>
            </div>
            <div className="evidence-item">
              <span className="label">{t("evidence.status")}</span>
              <span className={txData.effects?.status?.status === "success" ? "status-ok" : "status-fail"}>
                {txData.effects?.status?.status || t("status.unknown")}
              </span>
            </div>
            {txData.effects?.status?.status === "success" && (
              <div className="evidence-item">
                <a
                  href={`https://testnet.suivision.xyz/txblock/${txData.digest}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm"
                >
                  {t("evidence.viewSuiVision")}
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
