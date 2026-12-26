import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { ClerkProvider } from "@clerk/react";
import { dark } from "@clerk/ui/themes";
import { CssBaseline, GlobalStyles, StyledEngineProvider, ThemeProvider } from "@mui/material";
import "./index.css";
import App from "./App.jsx";
import theme, { colors } from "./components/theme";

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ClerkProvider
        publishableKey={publishableKey}
        appearance={{
          theme: dark,
          variables: {
            colorPrimary: colors.amber[400],
            colorBackground: colors.background.paper,
            colorText: colors.text.primary,
            colorTextSecondary: colors.text.secondary,
            colorInputBackground: colors.background.input,
            colorInputText: colors.text.primary,
            borderRadius: "10px",
          },
        }}
        signInUrl="/sign-in"
        signUpUrl="/sign-up"
        signInFallbackRedirectUrl="/dashboard"
        signUpFallbackRedirectUrl="/dashboard"
      >
        <StyledEngineProvider enableCssLayer>
          <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
          </ThemeProvider>
        </StyledEngineProvider>
      </ClerkProvider>
    </BrowserRouter>
  </StrictMode>
);
