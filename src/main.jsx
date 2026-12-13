import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import { ClerkProvider } from '@clerk/react';
import { GlobalStyles, StyledEngineProvider } from '@mui/material';
import './index.css'
import App from './App.jsx'

const key = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ClerkProvider publishableKey={key}>
      <StyledEngineProvider enableCssLayer>
        <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
        <App />
      </StyledEngineProvider>
    </ClerkProvider>
  </BrowserRouter>
)
