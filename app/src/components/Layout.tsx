import { Link, useLocation } from "react-router-dom";
import { ConnectButton } from "@mysten/dapp-kit";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";
import LangSwitch from "./LangSwitch";
import { useDemoMode } from "../DemoMode";

const NAV_ITEMS = [
  { path: "/", key: "nav.home" },
  { path: "/console", key: "nav.console" },
  { path: "/evidence", key: "nav.evidence" },
  { path: "/submission", key: "nav.submit" },
];

export default function Layout({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const location = useLocation();
  const { isDemo } = useDemoMode();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-left">
          <Link to="/" className="logo-link">
            <span className="logo-icon">🛡️</span>
            <span className="logo-text">HedgeReceipt</span>
          </Link>
        </div>
        <nav className="topbar-nav">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>
        <div className="topbar-right">
          <LangSwitch />
          {isDemo ? <span className="demo-badge">🧪 Demo Mode</span> : <ConnectButton />}
        </div>
      </header>
      <main className="main-content">{children}</main>
      <footer className="bottom-bar">
        <span>{t("footer.testnet")}</span>
        <span className="sep">|</span>
        <span>{t("footer.copyright")}</span>
      </footer>
    </div>
  );
}
