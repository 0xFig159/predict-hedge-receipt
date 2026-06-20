import { useTranslation } from "react-i18next";
import { Trans } from "react-i18next";

const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID || "";

export default function Submission() {
  const { t } = useTranslation();

  return (
    <div className="page submission">
      <h1 className="page-title">{t("submission.title")}</h1>
      <p className="page-desc">{t("submission.desc")}</p>

      <section className="panel">
        <h2>{t("submission.projectInfo")}</h2>
        <div className="submission-grid">
          <div className="submission-item">
            <span className="label">{t("submission.projectName")}</span>
            <span className="value">Predict Hedge Receipt</span>
          </div>
          <div className="submission-item">
            <span className="label">{t("submission.track")}</span>
            <span className="value">DeepBook</span>
          </div>
          <div className="submission-item">
            <span className="label">{t("submission.oneLiner")}</span>
            <span className="value">{t("submission.oneLinerValue")}</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>{t("submission.deployment")}</h2>
        <div className="submission-grid">
          <div className="submission-item">
            <span className="label">{t("submission.network")}</span>
            <span className="value">{t("footer.testnet")}</span>
          </div>
          <div className="submission-item">
            <span className="label">{t("submission.packageId")}</span>
            <code className="mono">{PACKAGE_ID || t("submission.tbdDeploy")}</code>
          </div>
          <div className="submission-item">
            <span className="label">{t("submission.explorer")}</span>
            {PACKAGE_ID ? (
              <a
                href={`https://testnet.suivision.xyz/package/${PACKAGE_ID}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("submission.suiVision")}
              </a>
            ) : (
              <span className="dim">{t("submission.tbd")}</span>
            )}
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>{t("submission.links")}</h2>
        <div className="submission-grid">
          <div className="submission-item">
            <span className="label">{t("submission.website")}</span>
            <span className="value">http://localhost:31724</span>
          </div>
          <div className="submission-item">
            <span className="label">{t("submission.source")}</span>
            <span className="value">GitHub</span>
          </div>
          <div className="submission-item">
            <span className="label">{t("submission.license")}</span>
            <span className="value">MIT</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2>{t("submission.whyMatters")}</h2>
        <ul className="why-list">
          <li>
            <Trans i18nKey="submission.why1">
              <strong>DeepBook Financial Depth</strong> &mdash; Wraps Predict from
              &ldquo;guess up/down&rdquo; into a treasury hedging tool — a serious financial product.
            </Trans>
          </li>
          <li>
            <Trans i18nKey="submission.why2">
              <strong>Smaller than a Vault</strong> &mdash; Does not manage a pool of user funds.
              Records individual hedge receipts and PnL. Easier to complete end-to-end.
            </Trans>
          </li>
          <li>
            <Trans i18nKey="submission.why3">
              <strong>Sui Object Value</strong> &mdash; HedgeReceipt is composable,
              auditable, and exportable — ideal for DAO/treasury record-keeping.
            </Trans>
          </li>
          <li>
            <Trans i18nKey="submission.why4">
              <strong>Differentiation</strong> &mdash; Avoids PLP risk, vol surface, ladder vaults.
              Pure buyer-side protection and reporting.
            </Trans>
          </li>
          <li>
            <Trans i18nKey="submission.why5">
              <strong>Honest About Risk</strong> &mdash; Shows costs and protection range clearly.
              No over-promised returns.
            </Trans>
          </li>
        </ul>
      </section>
    </div>
  );
}
