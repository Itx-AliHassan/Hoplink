import { Component } from "react";
import { BrowserRouter } from "react-router";
import { ClerkProvider } from "@clerk/react";
import { Toaster } from "react-hot-toast";
import RootRoutes from "./routes/index.jsx";
import ServerErrorPage from "./pages/errors/serverError.jsx";
import { AppProvider, FallbackAppProvider } from "./context/AppContext.jsx";
import { ClerkConfigContext } from "./context/contexts.jsx";

const rawClerkKey = (import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || "").trim();
const isClerkConfigured =
  Boolean(rawClerkKey) &&
  rawClerkKey !== "your_clerk_publishable_key" &&
  /^pk_(test|live)_/.test(rawClerkKey);

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "An unexpected rendering error occurred.",
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <ServerErrorPage
          title="Application error"
          message={this.state.message}
          onReset={() => this.setState({ hasError: false, message: "" })}
        />
      );
    }
    return this.props.children;
  }
}

function AppShell() {
  return (
    <AppErrorBoundary>
      <RootRoutes />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#171D19",
            color: "#F5F5F5",
            border: "1px solid #26332B",
            borderRadius: "12px",
            fontSize: "13px",
          },
          success: {
            iconTheme: {
              primary: "#22C55E",
              secondary: "#090B0A",
            },
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#F5F5F5",
            },
          },
        }}
      />
    </AppErrorBoundary>
  );
}

export default function App() {
  if (isClerkConfigured) {
    return (
      <ClerkConfigContext.Provider value={{ isConfigured: true }}>
        <ClerkProvider
          publishableKey={rawClerkKey}
          signInUrl="/auth/sign-in"
          signUpUrl="/auth/sign-up"
          signInFallbackRedirectUrl="/dashboard"
          signUpFallbackRedirectUrl="/registering"
        >
          <AppProvider>
            <BrowserRouter>
              <AppShell />
            </BrowserRouter>
          </AppProvider>
        </ClerkProvider>
      </ClerkConfigContext.Provider>
    );
  }

  return (
    <ClerkConfigContext.Provider value={{ isConfigured: false }}>
      <FallbackAppProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </FallbackAppProvider>
    </ClerkConfigContext.Provider>
  );
}
