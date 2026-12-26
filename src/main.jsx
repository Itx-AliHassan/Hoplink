import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import { ClerkProvider } from '@clerk/react';
import { dark } from "@clerk/ui/themes";
import { CssBaseline, GlobalStyles, StyledEngineProvider, ThemeProvider } from '@mui/material';
import './index.css'
import App from './App.jsx'
import theme from './components/theme';

const key = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ClerkProvider
      publishableKey={key}
      appearance={{
        theme: dark
      }}
      signInUrl='/auth/sign-in'
      signUpUrl='/auth/sign-up'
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
)
