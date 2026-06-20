import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SuiClientProvider, WalletProvider } from "@mysten/dapp-kit";
import { getJsonRpcFullnodeUrl } from "@mysten/sui/jsonRpc";
import "@mysten/dapp-kit/dist/index.css";
import "./index.css";
import "./i18n";
import App from "./App";
import { DemoProvider } from "./DemoMode";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <SuiClientProvider
        networks={{ testnet: { url: getJsonRpcFullnodeUrl("testnet"), network: "testnet" } }}
        defaultNetwork="testnet"
      >
        <WalletProvider autoConnect>
          <BrowserRouter>
            <DemoProvider>
              <App />
            </DemoProvider>
          </BrowserRouter>
        </WalletProvider>
      </SuiClientProvider>
    </QueryClientProvider>
  </StrictMode>
);
