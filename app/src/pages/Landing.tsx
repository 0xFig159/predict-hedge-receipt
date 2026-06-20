import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCurrentAccount, useSuiClientQuery } from "@mysten/dapp-kit";
import { useDemoMode } from "../DemoMode";

export default function Landing() {
  const { t } = useTranslation();
  const { isDemo } = useDemoMode();
  const account = useCurrentAccount();
  const { data: version } = useSuiClientQuery("getLatestSuiSystemState", undefined, {
    enabled: !!account,
  });

  return (
    <div className="page landing">
      <section className="hero-section">
        {isDemo && <div className="demo-badge" style={{ marginBottom: 16 }}>🧪 Demo Mode</div>}
        <div className="hero-badge">{t("landing.badge")}</div>
        <h1 className="hero-title">
          <span className="gold">{t("landing.title.protect")}</span> {t("landing.title.treasury")}
          <br />
          <span className="dim">{t("landing.title.subtitle")}</span>
        </h1>
        <p className="hero-desc">{t("landing.desc")}</p>
        <div className="hero-actions">
          <Link to="/console" className="btn btn-primary">
            {t("landing.openConsole")}
          </Link>
          <Link to="/evidence" className="btn btn-secondary">
            {t("landing.viewEvidence")}
          </Link>
        </div>
      </section>

      <section className="info-grid">
        <div className="info-card">
          <div className="info-icon">🛡️</div>
          <h3>{t("landing.card1.title")}</h3>
          <p>{t("landing.card1.desc")}</p>
        </div>
        <div className="info-card">
          <div className="info-icon">📜</div>
          <h3>{t("landing.card2.title")}</h3>
          <p>{t("landing.card2.desc")}</p>
        </div>
        <div className="info-card">
          <div className="info-icon">📊</div>
          <h3>{t("landing.card3.title")}</h3>
          <p>{t("landing.card3.desc")}</p>
        </div>
      </section>

      {version && (
        <section className="status-bar">
          <span className="status-dot" />
          {t("landing.statusBar", {
            epoch: version.epoch,
            count: version.activeValidators.length,
          })}
        </section>
      )}
    </div>
  );
}
